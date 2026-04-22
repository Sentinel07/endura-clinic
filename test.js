async function runNightlyBatch(db) {
    // CONFIGURATION
    const MAX_SHIFT_HOURS = 16; // Maximum allowed shift length
    const SMALL_BUFFER_MS = 60 * 1000; // 1 minute buffer to prevent overlap
    const BATCH_RUN_TIME = new Date(); // When batch started running

    const STATE = {
        IDLE: "IDLE", // No active shift
        WORKING: "WORKING" // Open shift exists
    };

    // LOAD ALL RELEVANT PUNCHES (ORDERED BY USER + TIME)
    const allPunches = TBD; // GET ALL PUNCHES within last 20 hours 

    // This Map holds the live shift state for each user (oloid)
    const userStateMap = new Map();

    // MAIN PROCESSING LOOP (Single Pass Across All Users)
    for (const punch of allPunches) {
        const oloid = punch.oloid; // Each punch carries its own user id
        const punchTime = new Date(punch.timestamp); // Normalize to Date

        // Initialize state if user encountered first time
        if (!userStateMap.has(oloid)) {
            userStateMap.set(oloid, {
                state: STATE.IDLE,
                clockInTime: null,
                scheduledStartTime: null
            });
        }
        const userState = userStateMap.get(oloid);

        // CLOCK IN HANDLING
        if (punch.type === "CLOCK_IN") {
            // CASE 1: Normal clock-in (no active shift)
            if (userState.state === STATE.IDLE) {
                userState.clockInTime = punchTime;
                userState.scheduledStartTime = new Date(punch.scheduled_start_time);
                userState.state = STATE.WORKING;
            }
            // CASE 2: Double clock-in (previous clock-out missing)
            else if (userState.state === STATE.WORKING) {
                const expectedEnd = new Date(userState.scheduledStartTime.getTime() + MAX_SHIFT_HOURS * 60 * 60 * 1000);
                const nextClockIn = punchTime;
                // Data corruption: new clock-in before old one
                if (nextClockIn <= userState.clockInTime) {
                    console.error("Clock-in out of order:", punch);
                    continue;
                }
                // If new clock-in happens BEFORE expected end, terminate current shift 
                if (nextClockIn <= expectedEnd) {
                    const autoOut = new Date(nextClockIn.getTime() - SMALL_BUFFER_MS);
                    console.log("Auto-closing shift (capped by next clock-in)");
                    sendAutoClockOutPunch(oloid, autoOut);
                } else {
                    // If new clock-in happens AFTER expected end, close old shift exactly at expected end
                    const autoOut = expectedEnd;
                    console.log("Auto-closing shift (new clock-in after expected end)");
                    sendAutoClockOutPunch(oloid, autoOut);
                }

                // Update user state - Start fresh shift
                userState.clockInTime = punchTime;
                userState.scheduledStartTime = new Date(punch.scheduled_start_time);
                userState.state = STATE.WORKING;
            }
        }

        // CLOCK OUT HANDLING
        else if (punch.type === "CLOCK_OUT") {
            // CASE 1: Normal working state
            if (userState.state === STATE.WORKING) {
                // Reset state after closing shift
                userState.clockInTime = null;
                userState.scheduledStartTime = null;
                userState.state = STATE.IDLE;
            }
        }
    }

    // POST LOOP: CLOSE ANY STILL-OPEN SHIFTS
    for (const [oloid, userState] of userStateMap.entries()) {
        if (userState.state === STATE.WORKING) {
            const expectedEnd = new Date(userState.scheduledStartTime.getTime() + MAX_SHIFT_HOURS * 60 * 60 * 1000);
            const hoursPastExpected = (BATCH_RUN_TIME - expectedEnd) / (1000 * 60 * 60);
            // If expected end not reached yet → do nothing
            if (hoursPastExpected > 0) {
                const autoOut = expectedEnd;
                console.log("Auto-closing shift (new clock-in after expected end)");
                sendAutoClockOutPunch(oloid, autoOut);
            }
        }
    }

    console.log("Nightly batch completed at:", new Date());
}