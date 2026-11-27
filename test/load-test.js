import autocannon from "autocannon";

const url = "http://localhost:3000/api/test_limit";

const instance = autocannon(
  {
    url,
    connections: 100, // 100 concurrent connections
    pipelining: 1,
    duration: 60,    // test for 60 seconds
    method: "GET"
  },
  (err, result) => {
    if (err) {
      console.error("Error:", err);
      return;
    }

    console.log("========== LOAD TEST RESULT ==========");
    console.log("Requests:", result.requests);
    console.log("Throughput:", result.throughput);
    console.log("Latency:", result.latency);
    console.log("Errors:", result.errors);
    console.log("Timeouts:", result.timeouts);
  }
);

autocannon.track(instance);