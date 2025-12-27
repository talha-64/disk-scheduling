const algorithmDescriptions = {
  FCFS: {
    name: "First Come First Serve (FCFS)",
    working: "Requests are served in the order they arrive.",
    characteristics: [
      "Simple to implement",
      "No starvation",
      "Poor average seek time",
    ],
    complexity: "O(n)",
  },

  SSTF: {
    name: "Shortest Seek Time First (SSTF)",
    working:
      "The disk head moves to the request closest to the current position.",
    characteristics: ["Better performance than FCFS", "May cause starvation"],
    complexity: "O(n²)",
  },

  SCAN: {
    name: "SCAN (Elevator Algorithm)",
    working:
      "The head moves in one direction servicing requests, then reverses.",
    characteristics: ["Reduced starvation", "Uniform wait time"],
    complexity: "O(n log n)",
  },

  "C-SCAN": {
    name: "Circular SCAN (C-SCAN)",
    working: "The head moves in one direction only and jumps back to start.",
    characteristics: ["Uniform wait time", "Better than SCAN for heavy load"],
    complexity: "O(n log n)",
  },

  LOOK: {
    name: "LOOK Algorithm",
    working:
      "Similar to SCAN but stops at the last request instead of disk end.",
    characteristics: ["Less unnecessary movement", "Efficient than SCAN"],
    complexity: "O(n log n)",
  },

  "C-LOOK": {
    name: "Circular LOOK (C-LOOK)",
    working: "Like C-SCAN but only goes as far as the last request.",
    characteristics: ["Most efficient SCAN variant", "Uniform wait time"],
    complexity: "O(n log n)",
  },
};

export default algorithmDescriptions;
