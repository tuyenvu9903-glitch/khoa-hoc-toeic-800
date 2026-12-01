// Three fixed full-length practice tests (200 questions, 120 minutes), chosen once from the banks (seeded,
// balancing skills, graphics and three-speaker sets) and then kept fixed, so scores are comparable between attempts.
// No question appears in two tests. Test n only uses sets of days up to its unlock day (sets written for
// later days stay hidden until then). Part 7 single passages: 9 sets = 29 questions (the bank has no
// two-question sets); double + triple passages: 25 questions, as in the real test.
export type FullTest = {
  id: string;
  title: string;
  /** First course day on which the test opens. */
  unlockDay: number;
  part1: string[];
  part2: string[];
  part3: string[];
  part4: string[];
  part5: string[];
  part6: string[];
  part7: string[];
};

export const fullTests: FullTest[] = [
  {
    id: "full-1",
    title: "Đề thi thử số 1",
    unlockDay: 45,
    part1: ["p1-13", "p1-26", "p1-10", "p1-14", "p1-23", "p1-20"],
    part2: ["w1d6-p2-3", "p2-24", "w2d12-p2-4", "p2-23", "w2d9-p2-4", "w1d3-p2-4", "w1d5-p2-5", "w2d10-p2-1", "w1d4-p2-2", "p2-04", "w1d7-p2-5", "w1d3-p2-5", "w2d8-p2-4", "p2-10", "w1d4-p2-6", "w2d10-p2-3", "p2-08", "w1d1-p2-2", "p2-09", "w1d6-p2-4", "w2d8-p2-2", "w1d4-p2-1", "p2-15", "p2-14", "w1d7-p2-1"],
    part3: ["p3-d44", "p3-d43", "p3-d42", "p3-d41", "p3-d40", "p3-d37", "p3-d32", "p3-d30", "p3-d27", "p3-d23", "p3-d17", "p3-04", "p3-03"],
    part4: ["p4-d45", "p4-d44", "p4-d41", "p4-d40", "p4-d35", "p4-d30", "p4-d24", "p4-d20", "p4-d19", "p4-04"],
    part5: ["w1d6-p5-4", "p5-cj-05", "w2d14-p5-3", "w1d7-p5-1", "w2d14-p5-4", "w2d14-p5-1", "p5-gi-03", "w2d8-p5-1", "w2d8-p5-3", "w1d7-p5-5", "p5-pv-04", "p5-pv-02", "w2d9-p5-3", "p5-pr-01", "w1d5-p5-2", "w2d12-p5-1", "w1d7-p5-2", "w1d5-p5-3", "w2d12-p5-4", "p5-sv-06", "w1d4-p5-1", "w2d13-p5-4", "w1d4-p5-6", "w2d13-p5-2", "p5-sv-05", "p5-te-01", "w2d10-p5-4", "w1d3-p5-6", "p5-te-04", "w2d10-p5-2"],
    part6: ["p6-04", "p6-05", "p6-02", "p6-06"],
    part7: ["p7-05", "p7-d30", "w1d7-p7", "p7-d20", "w2d14-p7", "w2d11-p7", "w2d9-p7", "w1d2-p7", "p7-d19", "p7-d31", "p7-d33", "p7-d42", "p7-d44", "p7-d45"],
  },
  {
    id: "full-2",
    title: "Đề thi thử số 2",
    unlockDay: 51,
    part1: ["p1-04", "p1-01", "p1-05", "p1-28", "p1-03", "p1-18"],
    part2: ["w2d14-p2-4", "p2-22", "w1d3-p2-6", "p2-17", "w1d6-p2-6", "w1d4-p2-5", "w2d13-p2-4", "w1d7-p2-6", "w2d10-p2-2", "w1d6-p2-1", "w2d11-p2-4", "p2-05", "p2-11", "w1d5-p2-2", "w1d3-p2-1", "w2d8-p2-1", "w1d5-p2-1", "w2d9-p2-1", "w2d13-p2-3", "w1d7-p2-4", "p2-02", "p2-03", "w1d4-p2-4", "w2d9-p2-2", "w1d3-p2-3"],
    part3: ["p3-d51", "p3-d50", "p3-d49", "p3-d46", "p3-d39", "p3-d36", "p3-d35", "p3-d29", "p3-d25", "p3-d20", "p3-d16", "p3-05", "p3-02"],
    part4: ["p4-d49", "p4-d48", "p4-d47", "p4-d38", "p4-d34", "p4-d26", "p4-d22", "p4-d18", "p4-05", "p4-02"],
    part5: ["p5-cj-04", "w1d6-p5-3", "w1d6-p5-5", "p5-cj-01", "p5-cj-02", "w1d6-p5-6", "p5-gi-04", "p5-gi-02", "w2d8-p5-4", "p5-gi-06", "p5-pv-01", "p5-pv-06", "w2d9-p5-1", "w1d5-p5-5", "p5-pr-03", "p5-pr-02", "w1d5-p5-1", "w1d5-p5-6", "w2d12-p5-2", "w1d4-p5-5", "w1d4-p5-4", "w1d4-p5-3", "w2d13-p5-3", "p5-sv-03", "p5-te-03", "p5-te-05", "w1d3-p5-5", "p5-te-06", "w1d2-p5-6", "w1d3-p5-4"],
    part6: ["p6-01", "p6-11", "p6-03", "p6-08"],
    part7: ["p7-d21", "p7-d15", "w2d13-p7", "p7-d23", "p7-02", "w1d1-p7", "w1d5-p7", "w2d10-p7", "w1d3-p7", "p7-d35", "p7-d37", "p7-d47", "p7-d49", "p7-d51"],
  },
  {
    id: "full-3",
    title: "Đề thi thử số 3",
    unlockDay: 56,
    part1: ["p1-08", "p1-21", "p1-12", "p1-06", "p1-09", "p1-07"],
    part2: ["w1d7-p2-3", "w1d5-p2-3", "w1d1-p2-6", "p2-18", "p2-16", "w2d11-p2-3", "w1d2-p2-6", "w1d1-p2-5", "w2d13-p2-1", "p2-06", "w2d12-p2-3", "w1d2-p2-2", "p2-12", "w2d12-p2-2", "w1d2-p2-5", "p2-07", "w1d2-p2-1", "w2d11-p2-1", "w2d14-p2-2", "w1d1-p2-1", "w1d2-p2-3", "p2-01", "w1d6-p2-5", "w1d1-p2-4", "w1d5-p2-6"],
    part3: ["p3-d56", "p3-d54", "p3-d53", "p3-d52", "p3-d47", "p3-d33", "p3-d31", "p3-d28", "p3-d22", "p3-d18", "p3-d15", "p3-06", "p3-01"],
    part4: ["p4-d56", "p4-d55", "p4-d54", "p4-d52", "p4-d31", "p4-d25", "p4-d21", "p4-d15", "p4-03", "p4-01"],
    part5: ["w1d6-p5-1", "p5-cj-03", "w2d14-p5-2", "w1d6-p5-2", "p5-cj-06", "w1d7-p5-3", "p5-gi-05", "w2d8-p5-2", "p5-gi-01", "p5-pv-03", "w2d9-p5-4", "p5-pv-05", "w2d9-p5-2", "w1d5-p5-4", "p5-pr-04", "w2d12-p5-3", "p5-pr-06", "p5-pr-05", "p5-sv-04", "w2d13-p5-1", "p5-sv-01", "p5-sv-02", "w1d7-p5-6", "w1d4-p5-2", "w2d10-p5-3", "p5-te-02", "w1d3-p5-2", "w2d10-p5-1", "w1d3-p5-3", "w1d3-p5-1"],
    part6: ["p6-12", "p6-10", "p6-09", "p6-07"],
    part7: ["p7-d16", "p7-d18", "w2d8-p7", "p7-04", "w1d6-p7", "p7-d25", "w1d4-p7", "p7-d28", "p7-03", "p7-d38", "p7-d40", "p7-d52", "p7-d54", "p7-d56"],
  },
];
