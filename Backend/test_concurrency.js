import axios from 'axios';

const BACKEND_URL = 'http://localhost:4000'; // Default backend port

async function testConcurrency() {
  console.log("---- Testing Booking Concurrency ----");
  
  try {
    // 1. Fetch available doctors
    const docRes = await axios.get(`${BACKEND_URL}/api/doctor/list`);
    const doctor = docRes.data.doctors[0]; // grab the first doctor
    if (!doctor) {
      return console.log("No doctors found! Please add a doctor first.");
    }
    
    // We'll try to book a slot for tomorrow at 10:00 AM
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const slotDate = `${tomorrow.getDate()}_${tomorrow.getMonth() + 1}_${tomorrow.getFullYear()}`;
    const slotTime = "10:00 AM";

    console.log(`Target Doctor: ${doctor.name}`);
    console.log(`Target Slot: ${slotDate} at ${slotTime}`);

    // 2. Register User 1
    const ts = Date.now();
    const u1Response = await axios.post(`${BACKEND_URL}/api/user/register`, {
      name: "Test User 1",
      email: `test1_${ts}@test.com`,
      password: "password1234"
    });
    const token1 = u1Response.data.token;
    console.log("Registered User 1 successfully.");

    // 3. Register User 2
    const u2Response = await axios.post(`${BACKEND_URL}/api/user/register`, {
      name: "Test User 2",
      email: `test2_${ts}@test.com`,
      password: "password1234"
    });
    const token2 = u2Response.data.token;
    console.log("Registered User 2 successfully.");

    // 4. Try to book the same appointment at the EXACT same time
    console.log("\nAttempting to book the EXACT SAME SLOT simultaneously...");
    const req1 = axios.post(`${BACKEND_URL}/api/user/book-appointment`, {
      docId: doctor._id,
      slotDate,
      slotTime
    }, { headers: { token: token1 } });

    const req2 = axios.post(`${BACKEND_URL}/api/user/book-appointment`, {
      docId: doctor._id,
      slotDate,
      slotTime
    }, { headers: { token: token2 } });

    // Wait for both to complete
    const [res1, res2] = await Promise.all([req1, req2]);

    console.log("\n--- Results ---");
    console.log(`User 1 Booking Status: ${res1.data.success ? 'SUCCESS' : 'FAILED'} - ${res1.data.message}`);
    console.log(`User 2 Booking Status: ${res2.data.success ? 'SUCCESS' : 'FAILED'} - ${res2.data.message}`);
    
    // If BOTH succeeded, there is a race condition
    if (res1.data.success && res2.data.success) {
      console.log("\n⚠️ WARNING: Both users successfully booked the exact same slot! This means your MongoDB database is suffering from Concurrency Double-Booking.");
      console.log("Your check `if (slots_booked[slotDate].includes(slotTime))` failed because both requests read from the DB before either one could write the new state.");
    } else {
      console.log("\n✅ Database correctly handled the concurrency and blocked the double-booking.");
    }
  } catch (error) {
    console.error("Test failed to execute:", error.message);
  }
}

testConcurrency();
