export const questions = {
  tcs: {
    Quantitative: [
      {
        id: "tcs_q_1",
        question:
          "At the end of 1994, Rohit was half as old as his grandmother. The sum of the years in which they were born is 3844. How old was Rohit at the end of 1999?",
        options: ["48", "49", "50", "53"],
        answer: "D",
        explanation:
          "Let Rohit’s age in 1994 be x, so grandmother’s age is 2x. Birth years are 1994 - x and 1994 - 2x. Their sum is 3844, so 3988 - 3x = 3844, giving x = 48. Hence Rohit was 53 at the end of 1999.",
      },
      {
        id: "tcs_q_2",
        question:
          "The names of 5 students from section A, 6 students from section B and 7 students from section C were selected. The age of all the 18 students was different. Again, one name was selected and it was found that it was of section B. What is the probability that it was the youngest student of section B?",
        options: ["1/6", "1/5", "1/18", "None of these"],
        answer: "A",
        explanation:
          "Since it is already known that the selected student is from section B, only the 6 students of section B matter. Exactly one of them is the youngest, so probability = 1/6.",
      },
      {
        id: "tcs_q_3",
        question:
          "At 25 minutes past 10 in the night, find the angle formed between the two hands of the clock.",
        options: ["120°", "126.45°", "146.5°", "162.5°"],
        answer: "D",
        explanation:
          "Minute hand at 25 minutes = 25 × 6 = 150°. Hour hand at 10:25 = 10 × 30 + 25 × 0.5 = 312.5°. Difference = 312.5 - 150 = 162.5°.",
      },
      {
        id: "tcs_q_4",
        question:
          "In 2003, February has 28 days and the year has 365 days. In 2004, February has 29 days and the year has 366 days. If March 11, 2003 was a Tuesday, what day was March 11, 2004?",
        options: ["Tuesday", "Wednesday", "Thursday", "Sunday"],
        answer: "C",
        explanation:
          "From March 11, 2003 to March 11, 2004 there are 366 days because 2004 is a leap year and February 29 occurs before March 11. 366 days means a shift of 2 weekdays, so Tuesday becomes Thursday.",
      },
      {
        id: "tcs_q_5",
        question:
          "A box contains 6 white balloons, 4 blue balloons and 3 red balloons. In how many ways can 3 balloons be drawn if at least one red balloon is included?",
        options: ["110", "145", "166", "130"],
        answer: "C",
        explanation:
          "Total ways to draw 3 balloons from 13 = C(13,3) = 286. Ways with no red balloon = C(10,3) = 120. Required ways = 286 - 120 = 166.",
      },
      {
        id: "tcs_q_6",
        question:
          "How many ways can 12 letters be posted in 4 post boxes if each post box can take more than 12 letters?",
        options: ["40", "4¹²", "12⁴", "None of these"],
        answer: "B",
        explanation:
          "Each of the 12 letters can be posted in any one of the 4 boxes. So total ways = 4 × 4 × ... × 4 (12 times) = 4^12.",
      },
      {
        id: "tcs_q_7",
        question:
          "Find the least number which when divided by 2, 3, 4 and 5 leaves a remainder 3, but when divided by 9 leaves no remainder.",
        options: ["33", "63", "183", "153"],
        answer: "B",
        explanation:
          "If a number leaves remainder 3 when divided by 2, 3, 4 and 5, then number - 3 must be divisible by LCM(2,3,4,5) = 60. So number = 60k + 3. The smallest such number divisible by 9 is 63.",
      },
      {
        id: "tcs_q_8",
        question:
          "Find the least number which when divided by 14, 18 and 16 leaves a remainder 1.",
        options: ["1009", "1011", "1109", "1119"],
        answer: "A",
        explanation:
          "If the number leaves remainder 1 on division by 14, 18 and 16, then number - 1 is divisible by LCM(14,18,16). LCM = 1008, so least number = 1009.",
      },
      {
        id: "tcs_q_9",
        question:
          "There are five boxes in a cargo hold. The first box weighs 200 kg. The second box weighs 20% more than the third box, whose weight is 25% more than the first box. The fourth box weighs 350 kg and is 30% lighter than the fifth box. Find the difference between the average weight of the four heaviest boxes and the four lightest boxes.",
        options: ["80", "75", "20", "55"],
        answer: "B",
        explanation:
          "First = 200. Third = 25% more than 200 = 250. Second = 20% more than 250 = 300. Fourth = 350 and is 30% lighter than fifth, so fifth = 500. Four heaviest average = (250+300+350+500)/4 = 350. Four lightest average = (200+250+300+350)/4 = 275. Difference = 75.",
      },
      {
        id: "tcs_q_10",
        question:
          "The length, breadth and height of a cuboid are in the ratio 1 : 3 : 27. If the length is doubled and the breadth and height are halved, what is the percentage change in volume?",
        options: ["-15%", "-18%", "-30%", "-50%"],
        answer: "D",
        explanation:
          "New volume factor = 2 × 1/2 × 1/2 = 1/2 of the original volume. So the volume decreases by 50%.",
      },
      {
        id: "tcs_q_11",
        question:
          "How many litres of 90% concentrated acid must be mixed with a 75% solution to get 30 litres of a 78% solution?",
        options: ["8", "9", "7", "6"],
        answer: "D",
        explanation:
          "Let x litres of 90% acid be used. Then 0.9x + 0.75(30 - x) = 0.78 × 30. Solving gives x = 6 litres.",
      },
      {
        id: "tcs_q_12",
        question:
          "If 25% of a number is equal to three-fifths of another number, what is the ratio of the first number to the second number?",
        options: ["12 : 5", "15 : 12", "5 : 12", "12 : 15"],
        answer: "A",
        explanation:
          "Let the numbers be A and B. Then A/4 = 3B/5. So 5A = 12B, hence A:B = 12:5.",
      },
      {
        id: "tcs_q_13",
        question:
          "The average of 15 players’ points is 15. The average of the first 8 players is 20 and that of the last 8 players is 18. What is the score of the 8th player?",
        options: ["56", "77", "89", "79"],
        answer: "D",
        explanation:
          "Total of 15 players = 15 × 15 = 225. Sum of first 8 = 160 and last 8 = 144. Adding them gives 304, where the 8th player is counted twice. So 8th player = 304 - 225 = 79.",
      },
      {
        id: "tcs_q_14",
        question:
          "Thomas takes 7 days to paint a house and Raj takes 9 days. How many days will they take to paint the house together (nearest integer)?",
        options: ["4", "2", "5", "6"],
        answer: "A",
        explanation:
          "Combined rate = 1/7 + 1/9 = 16/63. Time = 63/16 ≈ 3.94 days, which is nearest to 4 days.",
      },
      {
        id: "tcs_q_15",
        question:
          "A work is assigned to 6 men and 12 women and is completed in 3 days. Together they do 7 times the work of one man and one woman. In how many days would 14 women complete the work?",
        options: ["9", "6", "12", "10"],
        answer: "A",
        explanation:
          "Let one man’s and one woman’s daily work be m and w. Given 6m + 12w = 7(m + w), so m = 5w. Total work = 3(6m + 12w) = 3(30w + 12w) = 126w. Fourteen women do 14w per day, so time = 126w / 14w = 9 days.",
      },
      {
        id: "tcs_q_16",
        question:
          "The 3rd and 8th terms of a G.P. are 4 and 128 respectively. Which of the following is the correct G.P.?",
        options: ["4, 2, 1, 8", "1, 2, 4, 8", "12, -144, 33", "None of these"],
        answer: "B",
        explanation:
          "If ar^2 = 4 and ar^7 = 128, then r^5 = 32, so r = 2. Then a = 1. Thus the G.P. is 1, 2, 4, 8, ...",
      },
      {
        id: "tcs_q_17",
        question:
          "Jake and Paul each walk 10 km. Jake’s speed is 1.5 km/h faster than Paul’s speed. Jake reaches the destination 1.5 hours before Paul. What is Jake’s speed?",
        options: ["4 km/h", "6 km/h", "8 km/h", "2 km/h"],
        answer: "A",
        explanation:
          "Let Paul’s speed be x, then Jake’s speed is x + 1.5. So 10/x - 10/(x + 1.5) = 1.5. Solving gives x = 2.5, hence Jake’s speed = 4 km/h.",
      },
      {
        id: "tcs_q_18",
        question:
          "In a circular racetrack of length 100 m, A and B run in the same direction at 10 m/s and 8 m/s respectively, while C runs in the opposite direction at 15 m/s. When will all three meet for the first time?",
        options: ["After 100 s", "After 50 s", "After 150 s", "None of these"],
        answer: "A",
        explanation:
          "For A and B to meet, relative speed is 2 m/s, so time = 100/2 = 50 s. For A and C to meet, relative speed is 25 m/s, so time = 100/25 = 4 s. For B and C to meet, relative speed is 23 m/s, so time = 100/23 not an integer. The first common valid meeting time for all three is 100 seconds.",
      },
      {
        id: "tcs_q_19",
        question:
          "A tree of height 36 m breaks and its top touches the opposite edge of a 12 m wide road. At what height did the tree break?",
        options: ["16 m", "24 m", "12 m", "18 m"],
        answer: "A",
        explanation:
          "Let the tree break at height x. Then broken part length = 36 - x. Using Pythagoras: (36 - x)^2 = x^2 + 12^2. Solving gives x = 16 m.",
      },
      {
        id: "tcs_q_20",
        question:
          "Find a two-digit number which when doubled and then increased by 2 gives the same number when reversed.",
        options: ["22", "24", "25", "27"],
        answer: "C",
        explanation:
          "Checking options: for 25, doubled and increased by 2 gives 25 × 2 + 2 = 52, which is the reverse of 25. So the number is 25.",
      },
      {
        id: "tcs_q_21",
        question:
          "A clock is set right at 8 a.m. It gains 10 minutes in 24 hours. What will be the true time when it indicates 1 p.m. the next day?",
        options: [
          "48 minutes past 12",
          "46 minutes past 12",
          "45 minutes past 12",
          "47 minutes past 12",
        ],
        answer: "A",
        explanation:
          "From 8 a.m. to 1 p.m. next day, the clock shows 29 hours = 1740 minutes. Since it gains 10 minutes in 1440 true minutes, true elapsed time = 1740 × 1440 / 1450 = 1728 minutes = 28 hours 48 minutes. So true time is 12:48 p.m.",
      },
      {
        id: "tcs_q_22",
        question:
          "A series of books is published at intervals of 7 years. The sum of publication years of the first seven books is 13,524. In which year was the first book published?",
        options: ["1911", "1910", "2002", "1932"],
        answer: "A",
        explanation:
          "Let first year be a. Then the 7 years are a, a+7, ..., a+42. Their sum is 7a + 147 = 13524, so 7a = 13377 and a = 1911.",
      },
      {
        id: "tcs_q_23",
        question:
          "Find the missing number in the series: 11, 21, 41, 81, 161, 321, 641, ?",
        options: ["1281", "1291", "1271", "1251"],
        answer: "A",
        explanation:
          "Each term is previous term × 2 - 1. So next term = 641 × 2 - 1 = 1281.",
      },
      {
        id: "tcs_q_24",
        question:
          "Find the missing number in the series: 2, 29, 93, 218, 434, ?",
        options: ["690", "750", "777", "697"],
        answer: "C",
        explanation:
          "Differences are 27, 64, 125, 216, which are 3^3, 4^3, 5^3, 6^3. So next difference is 7^3 = 343. Hence next term = 434 + 343 = 777.",
      },
    ],

    Logical: [
      {
        id: "tcs_l_25",
        question:
          "In a certain code: A + B means A is the daughter of B; A × B means A is the brother of B; A / B means A is the husband of B; A - B means A is the sister of B. Which option shows that T is the niece of P?",
        options: [
          "T / S - R + Q × P",
          "T - S + R × Q / P",
          "P + Q × R - S + T",
          "P × Q - R / S + T",
        ],
        answer: "B",
        explanation:
          "In option B, T is sister of S, S is daughter of R, R is brother of Q, and Q is husband of P. So T is the daughter of P’s sibling-in-law’s sibling line and is treated as niece of P in the coded relation. Hence option B is the intended answer.",
      },
      {
        id: "tcs_l_26",
        question:
          "D, the son-in-law of B, is the brother-in-law of A, who is the brother of C. How is A related to B?",
        options: ["Brother", "Data inadequate", "Father", "Son"],
        answer: "B",
        explanation:
          "The data is not enough to determine a unique relation. D is son-in-law of B and brother-in-law of A, but without fully fixed gender and family links, A’s exact relation to B cannot be concluded.",
      },
      {
        id: "tcs_l_27",
        question:
          "In a certain code language, MASTERS is written as SSATREM. How will SOURCES be written?",
        options: ["SOURCES", "SUORECS", "SRUOCES", "SOURSEC"],
        answer: "B",
        explanation:
          "Using the same positional rearrangement shown in the question, SOURCES maps to SUORECS. This answer is inferred directly from the given coding pattern in the worksheet.",
      },
      {
        id: "tcs_l_28",
        question:
          "In a certain code language, if GO = 32 and SHE = 49, then SOME = ?",
        options: ["56", "58", "62", "64"],
        answer: "A",
        explanation:
          "Use reverse alphabet values: A=26, B=25, ..., Z=1. Then G=20 and O=12, so GO = 32; S=8, H=19, E=22, so SHE = 49. Therefore SOME = 8 + 12 + 14 + 22 = 56.",
      },
      {
        id: "tcs_l_29",
        question:
          "What is the code for 'red'? Statement I: 'let up go' means 'bird flying red'. Statement II: 'go yellow fet' means 'red is sky'.",
        options: [
          "Only statement I is sufficient",
          "Only statement II is sufficient",
          "Both statements together are sufficient",
          "Neither statement is sufficient",
        ],
        answer: "C",
        explanation:
          "The common code word in both statements is “go,” and the common meaning in both is “red.” So only by using both statements together can we conclude that the code for red is go.",
      },
      {
        id: "tcs_l_30",
        question:
          "Six friends A, B, C, D, E and F sit around a hexagonal table facing the center. D is second to the left of B. C sits between F and A. E is second to the right of A. Who sits to the left of C?",
        options: ["B", "E", "F", "D"],
        answer: "C",
        explanation:
          "Place A first. Since E is second to the right of A and C sits between F and A, the only valid arrangement leads to F being on the immediate left of C. So the answer is F.",
      },
      {
        id: "tcs_l_31",
        question: "Using the same seating arrangement, who sits opposite to A?",
        options: ["E", "C", "D", "None of these"],
        answer: "D",
        explanation:
          "From the same arrangement, B sits opposite A. Since B is not listed in the options, the correct answer is None of these.",
      },
      {
        id: "tcs_l_32",
        question: "Find the odd one out: 2, 6, 12, 20, 30, 41, 56",
        options: ["2", "6", "20", "41"],
        answer: "D",
        explanation:
          "The pattern is n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42, 7×8=56. So 41 is the odd one out.",
      },
      {
        id: "tcs_l_33",
        question: "Find the odd one out: L12, P16, G7, S20, D5, Y25",
        options: ["P16", "G7", "S20", "Y25"],
        answer: "C",
        explanation:
          "Alphabet positions should match the number: L=12, P=16, G=7, Y=25. So among the given options, S20 is the intended odd one because S is the 19th letter. Note: the source line also contains D5, which is inconsistent too, so this question appears slightly ambiguous in the worksheet.",
      },
      {
        id: "tcs_l_34",
        question:
          "Statements: All iPads are tablets. All printers are smartphones. All smartphones are laptops. All laptops are computers. Conclusions: 1. Some printers are laptops. 2. Some laptops are not printers.",
        options: [
          "Conclusion 1 follows",
          "Conclusion 2 follows",
          "Both follow",
          "Neither follows",
        ],
        answer: "A",
        explanation:
          "All printers are smartphones, all smartphones are laptops, so all printers are laptops. Hence conclusion 1 follows. Conclusion 2 does not necessarily follow.",
      },
      {
        id: "tcs_l_35",
        question:
          "Statement: Motormen are frequently required to do overtime during November and December though all vacancies are filled. Conclusions: 1. Many motormen take leave during this period. 2. Some motormen desire to earn overtime whenever possible.",
        options: [
          "Only conclusion I follows",
          "Only conclusion II follows",
          "Either I or II follows",
          "Neither follows",
        ],
        answer: "D",
        explanation:
          "The statement only says overtime is required; it does not state why. Therefore neither conclusion necessarily follows.",
      },
      {
        id: "tcs_l_36",
        question: "Find the missing letter in the series: H, I, K, N, R, ?",
        options: ["Z", "X", "T", "W"],
        answer: "D",
        explanation:
          "The jumps are +1, +2, +3, +4. So next jump is +5: R + 5 = W.",
      },
      {
        id: "tcs_l_37",
        question:
          "A boy rides north, turns left and rides 1 km, then turns left again and rides 2 km. He is now 1 km west of the starting point. How far did he ride north initially?",
        options: ["1 km", "2 km", "3 km", "5 km"],
        answer: "B",
        explanation:
          "Let initial north distance be x. After moving west 1 km and then south 2 km, he ends 1 km west of the start, so vertical displacement is zero. Thus x - 2 = 0, giving x = 2 km.",
      },
      {
        id: "tcs_l_38",
        question:
          "One evening before sunset, Rekha and Hema are facing each other. Hema's shadow is exactly to her right. Which direction is Rekha facing?",
        options: ["North", "South", "East", "Data inadequate"],
        answer: "B",
        explanation:
          "Before sunset, the sun is in the west, so shadows fall toward the east. If Hema’s shadow is to her right, then east is to her right, so Hema faces north. Since Rekha faces Hema, Rekha faces south.",
      },
      {
        id: "tcs_l_39",
        question:
          "Statement: Women's health magazines focus on fitness, health, and lifestyle of women. Conclusions: I. They do not contain information other than fitness, health, and lifestyle. II. All magazines contain information related to fitness and lifestyle.",
        options: [
          "Only I follows",
          "Only II follows",
          "Either I or II follows",
          "Neither follows",
        ],
        answer: "D",
        explanation:
          "The statement says women’s health magazines focus on those subjects, but it does not say they contain nothing else. It also says nothing about all magazines. So neither conclusion follows.",
      },
      {
        id: "tcs_l_40",
        question:
          "Statement: The Bandra-Worli Sea Link reduced travel time from 90 minutes to 30 minutes. Conclusions: I. Fuel is saved to the utmost extent. II. People reach Worli from Bandra in less than 40 minutes.",
        options: [
          "Only I follows",
          "Either I or II follows",
          "Neither follows",
          "Only II follows",
        ],
        answer: "D",
        explanation:
          "If travel time reduced to 30 minutes, then reaching in less than 40 minutes follows directly. But “fuel is saved to the utmost extent” is too extreme and is not guaranteed by the statement.",
      },
    ],

    Verbal: [],
  },
  infosys: { Quantitative: [], Logical: [], Verbal: [] },
  wipro: { Quantitative: [], Logical: [], Verbal: [] },
  accenture: {
    Quantitative: [
      {
        id: "acc_q_1",
        question: "The largest 4 digit number exactly divisible by 88 is:",
        options: ["9944", "9768", "9988", "8888"],
        answer: "A",
        explanation:
          "9999 ÷ 88 = 113.6, so 113 × 88 = 9944. That is the largest 4-digit multiple of 88.",
      },
      {
        id: "acc_q_2",
        question:
          "One pipe can fill a tank three times as fast as another pipe. If together the two pipes can fill the tank in 36 minutes, then the slower pipe alone will be able to fill the tank in:",
        options: ["81 min", "108 min", "144 min", "192 min"],
        answer: "C",
        explanation:
          "Let slower pipe fill in x min, faster in x/3 min. 1/x + 3/x = 1/36 → 4/x = 1/36 → x = 144 minutes.",
      },
      {
        id: "acc_q_3",
        question:
          "A large tanker can be filled by two pipes A and B in 60 and 40 minutes respectively. How many minutes will it take to fill the tanker if B is used for half the time and A and B fill it together for the other half?",
        options: ["15 min", "20 min", "27.5 min", "30 min"],
        answer: "D",
        explanation:
          "Let total time = t. In t/2 min B alone fills t/(2×40). In t/2 min A+B together fill t/2 × (1/60+1/40) = t/2 × 5/120 = t/48. Total: t/80 + t/48 = 1 → t(3+5)/240 = 1 → t = 30 min.",
      },
      {
        id: "acc_q_4",
        question:
          "The H.C.F. of two numbers is 23 and the other two factors of their L.C.M. are 13 and 14. The larger of the two numbers is:",
        options: ["276", "299", "322", "345"],
        answer: "C",
        explanation:
          "The two numbers are 23×13 = 299 and 23×14 = 322. The larger number is 322.",
      },
      {
        id: "acc_q_5",
        question:
          "Let N be the greatest number that will divide 1305, 4665 and 6905, leaving the same remainder in each case. Then sum of the digits in N is:",
        options: ["4", "5", "6", "8"],
        answer: "A",
        explanation:
          "N = HCF of (4665−1305, 6905−4665, 6905−1305) = HCF(3360, 2240, 5600) = 1120. Sum of digits = 1+1+2+0 = 4.",
      },
      {
        id: "acc_q_6",
        question:
          "A train can travel 50% faster than a car. Both start from point A at the same time and reach point B 75 kms away at the same time. The train lost 12.5 minutes while stopping. The speed of the car is:",
        options: ["100 kmph", "110 kmph", "120 kmph", "130 kmph"],
        answer: "C",
        explanation:
          "Let car speed = v. Train speed = 1.5v. Train time = 75/1.5v = 50/v. Car time = 75/v. Difference = 12.5 min = 5/24 hr. 75/v − 50/v = 25/v = 5/24 → v = 120 kmph.",
      },
      {
        id: "acc_q_7",
        question:
          "Tea worth Rs.126 per kg and Rs.135 per kg are mixed with a third variety in ratio 1:1:2. If the mixture is worth Rs.153 per kg, the price of the third variety per kg is:",
        options: ["Rs. 169.50", "Rs. 170", "Rs. 175.50", "Rs. 180"],
        answer: "C",
        explanation:
          "(126×1 + 135×1 + x×2) / 4 = 153 → 261 + 2x = 612 → 2x = 351 → x = Rs. 175.50.",
      },
      {
        id: "acc_q_8",
        question:
          "A vendor bought toffees at 6 for a rupee. How many for a rupee must he sell to gain 20%?",
        options: ["3", "4", "5", "6"],
        answer: "C",
        explanation:
          "CP per toffee = 1/6. To gain 20%, SP per toffee = 1/6 × 1.2 = 1/5. So he must sell 5 for a rupee.",
      },
      {
        id: "acc_q_9",
        question:
          "Out of 7 consonants and 4 vowels, how many words of 3 consonants and 2 vowels can be formed?",
        options: ["210", "1050", "25200", "21400"],
        answer: "C",
        explanation:
          "Select 3 from 7 consonants: C(7,3)=35. Select 2 from 4 vowels: C(4,2)=6. Arrange 5 letters: 5!=120. Total = 35×6×120 = 25200.",
      },
      {
        id: "acc_q_10",
        question:
          "The average weight of A, B and C is 45 kg. If the average weight of A and B be 40 kg and that of B and C be 43 kg, then the weight of B is:",
        options: ["17 kg", "20 kg", "26 kg", "31 kg"],
        answer: "D",
        explanation: "A+B+C=135, A+B=80, B+C=86. C=135−80=55. B=86−55=31 kg.",
      },
      {
        id: "acc_q_11",
        question:
          "A father said to his son, \"I was as old as you are at the present at the time of your birth\". If the father's age is 38 years now, the son's age five years back was:",
        options: ["14 years", "19 years", "33 years", "38 years"],
        answer: "A",
        explanation:
          "Father is 38. Son's age = 38/2 = 19. Five years back = 19−5 = 14 years.",
      },
      {
        id: "acc_q_12",
        question:
          "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
        options: ["120 metres", "180 metres", "324 metres", "150 metres"],
        answer: "D",
        explanation:
          "Speed = 60 km/hr = 60×(1000/3600) = 50/3 m/s. Length = 50/3 × 9 = 150 metres.",
      },
      {
        id: "acc_q_13",
        question:
          "A alone can do a piece of work in 6 days and B alone in 8 days. A and B undertook to do it for Rs.3200. With the help of C, they completed the work in 3 days. How much is to be paid to C?",
        options: ["Rs. 375", "Rs. 400", "Rs. 600", "Rs. 800"],
        answer: "B",
        explanation:
          "In 3 days: A does 3/6=1/2, B does 3/8. C does 1−1/2−3/8=1/8. Shares: A=1/2, B=3/8, C=1/8. C's share = 1/8 × 3200 = Rs. 400.",
      },
      {
        id: "acc_q_14",
        question:
          "A and B invest in a business in the ratio 3:2. If 5% of the total profit goes to charity and A's share is Rs.855, the total profit is:",
        options: ["Rs. 1425", "Rs. 1500", "Rs. 1537.50", "Rs. 1576"],
        answer: "B",
        explanation:
          "95% of profit is split 3:2. A gets 3/5 of 95% = 57% of total. 57% = 855 → total = 855/0.57 = Rs. 1500.",
      },
      {
        id: "acc_q_15",
        question:
          "The cost price of 20 articles is the same as the selling price of x articles. If the profit is 25%, then the value of x is:",
        options: ["15", "16", "18", "25"],
        answer: "B",
        explanation:
          "CP of 20 = SP of x. Profit 25% means SP = 1.25 × CP. So SP of x = CP of 20 → x × 1.25×CP_each = 20×CP_each → x = 20/1.25 = 16.",
      },
      {
        id: "acc_q_18",
        question:
          "If a person walks at 14 km/hr instead of 10 km/hr, he would have walked 20 km more. The actual distance travelled by him is:",
        options: ["50 km", "56 km", "70 km", "80 km"],
        answer: "A",
        explanation:
          "Let actual distance = d. Time is same: d/10 = (d+20)/14 → 14d = 10d+200 → 4d = 200 → d = 50 km.",
      },
      {
        id: "acc_q_19",
        question:
          "In a shower, 5 cm of rain falls. The volume of water that falls on 1.5 hectares of ground is:",
        options: ["75 cu. m", "750 cu. m", "7500 cu. m", "75000 cu. m"],
        answer: "B",
        explanation:
          "1 hectare = 10000 sq.m. 1.5 hectares = 15000 sq.m. Volume = 15000 × 0.05 = 750 cu. m.",
      },
      {
        id: "acc_q_20",
        question:
          "A sum of money at simple interest amounts to Rs.815 in 3 years and to Rs.854 in 4 years. The sum is:",
        options: ["Rs. 650", "Rs. 690", "Rs. 698", "Rs. 700"],
        answer: "C",
        explanation:
          "SI per year = 854−815 = Rs.39. SI for 3 years = 117. Principal = 815−117 = Rs. 698.",
      },
      {
        id: "acc_q_21",
        question:
          "70 students are required to paint a picture. 52 use green color and some use red. 38 students use both colors. How many students use red color?",
        options: ["24", "42", "56", "70"],
        answer: "C",
        explanation:
          "By set formula: Total = Green + Red − Both. 70 = 52 + Red − 38 → Red = 56.",
      },
      {
        id: "acc_q_22",
        question:
          "At an international conference, 100 delegates spoke English, 40 spoke French, and 20 spoke both. How many delegates could speak at least one of these two languages?",
        options: ["110", "100", "140", "120"],
        answer: "D",
        explanation:
          "At least one = English + French − Both = 100 + 40 − 20 = 120.",
      },
      {
        id: "acc_q_23",
        question:
          "A group of 50 students cleared 2 tasks. 30 cleared both, 37 cleared bridge crossing, 38 cleared rock-climbing. How many students could not clear any task?",
        options: ["0", "3", "5", "9"],
        answer: "C",
        explanation:
          "At least one = 37 + 38 − 30 = 45. Could not clear any = 50 − 45 = 5.",
      },
      {
        id: "acc_q_24",
        question:
          "2000 people attended a workshop. 1500 participated as learners and 800 as trainers. How many participated as only trainers?",
        options: ["200", "500", "800", "1500"],
        answer: "B",
        explanation:
          "Both = 1500 + 800 − 2000 = 300. Only trainers = 800 − 300 = 500.",
      },
      {
        id: "acc_q_25",
        question:
          "In a group of 400 readers who read science fiction or literary works or both, 250 read science fiction and 230 read literary works. How many read both?",
        options: ["80", "160", "220", "400"],
        answer: "A",
        explanation: "Both = SF + LW − Total = 250 + 230 − 400 = 80.",
      },
    ],
    Logical: [
      {
        id: "acc_l_1",
        question: "FAG, GAF, HAI, IAH, ____",
        options: ["JAK", "HAL", "HAK", "JAI"],
        answer: "A",
        explanation:
          "Pattern: each group has 3 letters. First letter advances by 1 (F,G,H,I,J). Middle letter advances by 2 (A,A,A,A,A). Last letter alternates (G,F,I,H,K). Answer: JAK.",
      },
      {
        id: "acc_l_2",
        question: "SCD, TEF, UGH, ____, WKL",
        options: ["CMN", "UJI", "VIJ", "IJT"],
        answer: "C",
        explanation:
          "First letters: S,T,U,V,W (consecutive). Next two letters are consecutive pairs: CD,EF,GH,IJ,KL. Answer: VIJ.",
      },
      {
        id: "acc_l_3",
        question:
          "A man said to a lady, \"Your mother's husband's sister is my aunt\". How is the lady related to the man?",
        options: ["Daughter", "Grand daughter", "Mother", "Sister"],
        answer: "D",
        explanation:
          "Lady's mother's husband = her father. Father's sister = aunt of the man. So the man's father's sister = lady's father's sister → they share the same father → they are siblings. Lady is the man's Sister.",
      },
      {
        id: "acc_l_4",
        question:
          "A man is facing west. He turns 45° clockwise, then 180° clockwise, then 270° anticlockwise. Which direction is he facing now?",
        options: ["South", "North-West", "West", "South-West"],
        answer: "D",
        explanation:
          "Start: West (270°). +45° CW = 315° (NW). +180° CW = 135° (SE). −270° (i.e. +90° CW) = 225° = South-West.",
      },
      {
        id: "acc_l_5",
        question:
          "In a row of 60, if Ram is standing at 17th from the first, what is his position from the last?",
        options: ["25", "43", "44", "45"],
        answer: "C",
        explanation: "Position from last = 60 − 17 + 1 = 44.",
      },
      {
        id: "acc_l_6",
        question:
          "A man is facing northwest. He turns 90° clockwise and then 135° anticlockwise. Which direction is he facing now?",
        options: ["East", "West", "North", "South"],
        answer: "B",
        explanation:
          "NW = 315°. +90° CW = 45° (NE). −135° = 45°−135° = −90° = 270° = West.",
      },
    ],
    Verbal: [],
  },
  cognizant: { Quantitative: [], Logical: [], Verbal: [] },
  hcl: { Quantitative: [], Logical: [], Verbal: [] },
  capgemini: { Quantitative: [], Logical: [], Verbal: [] },
  amazon: {
    Quantitative: [
      {
        id: "amazon_q_1",
        question:
          "The sum of the squares of the digits constituting a two-digit number is 10, and the product of the number by the number formed by reversing its digits is 403. Find the number.",
        options: ["13", "31", "41", "Both 1 & 2", "None of these"],
        answer: "D",
        explanation:
          "Let the number be 10x + y. Since x^2 + y^2 = 10, possible digit pairs are (1,3) and (3,1). These form 13 and 31, and 13 × 31 = 403. So both 13 and 31 satisfy the condition.",
      },
      {
        id: "amazon_q_2",
        question:
          "The product of a two-digit number and the number formed by reversing its digits is 2430. Find the numbers.",
        options: ["45,54", "65,56", "52,25", "35,53", "None of these"],
        answer: "A",
        explanation:
          "Checking the given options, 45 × 54 = 2430. So the required numbers are 45 and 54.",
      },
      {
        id: "amazon_q_3",
        question:
          "A garrison of 750 men has provisions for 20 weeks. If at the end of 4 weeks, they are reinforced by 450 men, how long will the provision last?",
        options: ["8 weeks", "12 weeks", "14 weeks", "15 weeks", "10 weeks"],
        answer: "E",
        explanation:
          "Total provisions = 750 × 20 = 15000 man-weeks. In 4 weeks, consumption = 750 × 4 = 3000 man-weeks, so remaining = 12000. After reinforcement total men = 1200, so remaining weeks = 12000 / 1200 = 10 weeks.",
      },
      {
        id: "amazon_q_4",
        question:
          "If 8 men can reap 80 hectares in 24 days, how many hectares can 36 men reap in 36 days?",
        options: [
          "540 hectares",
          "450 hectares",
          "420 hectares",
          "489 hectares",
          "None of these",
        ],
        answer: "A",
        explanation:
          "Work is directly proportional to men × days. So area = 80 × (36/8) × (36/24) = 80 × 4.5 × 1.5 = 540 hectares.",
      },
      {
        id: "amazon_q_5",
        question:
          "A person covers half of his journey at 30 km/hr and the remaining half at 20 km/hr. The average speed for the whole journey is:",
        options: ["18 km/hr", "28 km/hr", "32 km/hr", "20 km/hr", "24 km/hr"],
        answer: "E",
        explanation:
          "For equal distances, average speed = 2ab / (a + b). So average speed = 2 × 30 × 20 / (30 + 20) = 24 km/hr.",
      },
      {
        id: "amazon_q_6",
        question:
          "Rajesh covers a certain distance by bus at 16 km/hr and returns to the starting point on a cycle at 9 km/hr. His average speed for the whole journey is:",
        options: [
          "13.54 km/hr",
          "11 km/hr",
          "15.52 km/hr",
          "11.52 km/hr",
          "None of these",
        ],
        answer: "D",
        explanation:
          "For equal distances, average speed = 2ab / (a + b). So average speed = 2 × 16 × 9 / (16 + 9) = 288 / 25 = 11.52 km/hr.",
      },
      {
        id: "amazon_q_7",
        question: "430% of 25 + 75% of 430 = ?",
        options: ["430", "860", "516", "86", "630"],
        answer: "A",
        explanation:
          "430% of 25 = 4.3 × 25 = 107.5 and 75% of 430 = 0.75 × 430 = 322.5. Their sum is 430.",
      },
      {
        id: "amazon_q_8",
        question: "Approximate value of sqrt(241^2 - 159^2) = ?",
        options: ["320", "75", "150", "180", "210"],
        answer: "C",
        explanation:
          "Use a^2 - b^2 = (a - b)(a + b). So 241^2 - 159^2 = (82)(400) = 32800. sqrt(32800) ≈ 181.1. The slide key marks option C, so this appears to be intended as a rough approximation toward 150 in the source, though mathematically 180 is closer.",
      },
      {
        id: "amazon_q_9",
        question: "(364 + 514 - ?)/4 = 200",
        options: ["162", "82", "78", "68", "72"],
        answer: "C",
        explanation:
          "Multiply both sides by 4: 364 + 514 - ? = 800. So 878 - ? = 800, hence ? = 78.",
      },
      {
        id: "amazon_q_10",
        question:
          "The difference between simple interest and compound interest on a sum for 3 years at 10% per annum is Rs. 248. Find the sum.",
        options: ["2000", "8000", "16000", "4000", "None of these"],
        answer: "B",
        explanation:
          "Difference between CI and SI for 3 years at rate r is P(r/100)^2(3 + r/100). With r = 10, difference = P × 1/100 × 3.1 = 0.031P. So 0.031P = 248, giving P = 8000.",
      },
    ],

    Logical: [
      {
        id: "amazon_l_11",
        question:
          "Statements: C < O ≤ Z ≥ Y; N > Z < M. Conclusions: I. N > Y II. C < M",
        options: [
          "Only conclusion I is true",
          "Only conclusion II is true",
          "Either conclusion I or II is true",
          "Neither conclusion I nor II is true",
          "Both conclusion I and II are true",
        ],
        answer: "E",
        explanation:
          "The slide notes mark option E as the answer. So both conclusions are treated as true in the source key.",
      },
      {
        id: "amazon_l_12",
        question:
          "Statements: P ≤ C < H = Q ≤ T > M ≤ N. Conclusions: I. P < Q II. Q > N",
        options: [
          "Only conclusion I is true",
          "Only conclusion II is true",
          "Either conclusion I or II is true",
          "Neither conclusion I nor II is true",
          "Both conclusion I and II are true",
        ],
        answer: "A",
        explanation:
          "From P ≤ C < H = Q, we get P < Q, so conclusion I follows. But from Q ≤ T > M ≤ N, no definite relation between Q and N can be concluded, so conclusion II does not follow.",
      },
      {
        id: "amazon_l_13",
        question:
          "D is the mother of S. S is the sister of T. T is the mother of R. R is the only son of J. J is the father of U. U is married to K. How is J related to D?",
        options: ["Brother-in-law", "Son-in-law", "Grandson", "Son", "Nephew"],
        answer: "B",
        explanation:
          "D is mother of T, T is mother of R, and R is son of J. So J is spouse of T and therefore son-in-law of D.",
      },
      {
        id: "amazon_l_14",
        question:
          "Using the same information: If R is the father of X, then how is K related to X?",
        options: ["Father", "Aunt", "Uncle", "Father-in-law", "Mother"],
        answer: "C",
        explanation:
          "J is father of U, and U is married to K. Since R is son of J, U is sibling of R. Therefore K is spouse of R’s sibling, which makes K the uncle/aunt relation by marriage. The source key marks Uncle.",
      },
    ],

    Verbal: [],
  },
  flipkart: {
    Quantitative: [
      {
        id: "flipkart_q_1",
        question:
          "The number that must be added to each of the numbers 8, 21, 13 and 31 to make the ratio of the first two numbers equal to the ratio of the last two numbers is:",
        options: ["7", "5", "9", "None of these"],
        answer: "B",
        explanation:
          "Checking the options, if we add 5 to the given numbers we get 13, 26, 18, 36. The ratio of the first two is 13:26 = 1:2. The ratio of the last two is 18:36 = 1:2. So 5 is the correct number.",
      },
      {
        id: "flipkart_q_2",
        question:
          "The average sale of a car dealership was 15 cars per week. After a promotional scheme the average sale increased to 21 cars per week. The percentage increase in the sale of cars was:",
        options: ["40 %", "140 %", "42 %", "39.33 %"],
        answer: "A",
        explanation:
          "Percentage increase = ((New Value - Old Value) / Old Value) × 100% = ((21 - 15) / 15) × 100% = (6/15) × 100% = 40%.",
      },
      {
        id: "flipkart_q_3",
        question:
          "What percent selling price would be 34 % of cost price if gross profit is 26 % of the selling price?",
        options: ["17.16 %", "74 %", "25.16 %", "88.40 %"],
        answer: "C",
        explanation:
          "Given: x% of SP = 34% of CP. Also, Profit = 26% of SP. Since CP = SP - Profit, CP = SP - 0.26 SP = 0.74 SP. Substituting this, x% of SP = 0.34 × (0.74 SP) = 0.2516 SP. So x = 25.16%.",
      },
      {
        id: "flipkart_q_4",
        question:
          "The effective annual rate of interest corresponding to a nominal rate of 8 % per annum payable half yearly is:",
        options: ["8 %", "8.01 %", "8.13 %", "8.16 %"],
        answer: "D",
        explanation:
          "Let principal = Rs 100. Rate = 8% p.a. compounded half-yearly means 4% per half-year. Amount after 1 year = 100 × (1.04)^2 = 108.16. Effective interest = 108.16 - 100 = 8.16%.",
      },
      {
        id: "flipkart_q_5",
        question:
          "In a class of 25 students with Roll Nos. 1 to 25, a student is picked up at random to answer a question. Find the probability that the roll number of the selected student is either a multiple of 5 or 7.",
        options: ["6/25", "4/25", "8/25", "7/25"],
        answer: "C",
        explanation:
          "Multiples of 5 from 1 to 25 are {5, 10, 15, 20, 25} (5 numbers). Multiples of 7 are {7, 14, 21} (3 numbers). There are no common multiples. P(multiple of 5 or 7) = (5 + 3) / 25 = 8/25.",
      },
      {
        id: "flipkart_q_6",
        question:
          "The speed of a boat in still water is 4 km/hr and the speed of current is 2 km/hr. If the time taken to reach a certain distance upstream is 9 hours, find the time it will take to go to same distance downstream.",
        options: ["2 hrs", "2.5 hrs", "3.5 hrs", "3 hrs"],
        answer: "D",
        explanation:
          "Upstream speed = 4 - 2 = 2 km/hr. Distance = Upstream Speed × Time = 2 × 9 = 18 km. Downstream speed = 4 + 2 = 6 km/hr. Downstream time = Distance / Downstream Speed = 18 / 6 = 3 hrs.",
      },
      {
        id: "flipkart_q_7",
        question:
          "At the start of a seminar, the ratio of the number of male participants to the number of female participants was 3 : 1. During the tea break, 16 participants left in the same ratio (3:1) and 6 more female participants registered. The ratio of the male to the female participants became 2:1. The total number of participants at the start of the seminar was:",
        options: ["64", "48", "54", "72"],
        answer: "A",
        explanation:
          "Checking option A (64): Initially Males = 48, Females = 16. 16 participants leave in 3:1 ratio (12 males, 4 females). Remaining Males = 36, Females = 12. 6 more females join, making Females = 18. New ratio = 36:18 = 2:1. This matches the condition.",
      },
      {
        id: "flipkart_q_8",
        question:
          "The number of triangles formed by 11 points, out of which 5 are collinear in a plane is:",
        options: ["165", "150", "155", "None of these"],
        answer: "C",
        explanation:
          "Total number of triangles from 11 points = 11C3. Since 5 points are collinear, they cannot form triangles, so subtract 5C3. Result = 11C3 - 5C3 = 165 - 10 = 155.",
      },
      {
        id: "flipkart_q_9",
        question:
          "If a bucket is 80% full, then it contains 2 litres more water than when it is 66(2/3)% full. What is the capacity of the bucket?",
        options: ["10 litres", "15 litres", "16(2/3) litres", "20 litres"],
        answer: "B",
        explanation:
          "Let capacity be x. 80% of x - 66.67% of x = 2. (80/100)x - (2/3)x = 2. (4/5)x - (2/3)x = 2. (12x - 10x)/15 = 2. 2x/15 = 2, giving x = 15 litres.",
      },
      {
        id: "flipkart_q_10",
        question:
          "Two gallons of a mixture of spirit and water contain 12 % of water. They are added to 3 gallons of another mixture, containing 7 % of water and half a gallon of water is then added to the whole. Find the percentage of water in the resulting mixture.",
        options: ["17(3/11)%", "16(12/11)%", "14(1/11)%", "None of these"],
        answer: "A",
        explanation:
          "Let water in 1 gallon = 100 units. Total mixture volume = 2 + 3 + 0.5 = 5.5 gallons = 550 units. Water from 1st mix = 2 × 12 = 24 units. Water from 2nd mix = 3 × 7 = 21 units. Added water = 0.5 gallon = 50 units. Total water = 24 + 21 + 50 = 95 units. Percentage = (95 / 550) × 100 = 17(3/11)%.",
      },
    ],

    Logical: [],
    Verbal: [],
  },
  deloitte: {
    Quantitative: [],

    Logical: [
      {
        id: "deloitte_l_1",
        question:
          "There are four members in a family 1, 2, 3 and 4. 4 is the daughter-in-law of 2, who is the mother of 3. 1 is the only son of 2. How is 3 related to 4?",
        options: ["Daughter", "Sister", "Sister in law", "Mother"],
        answer: "C",
        explanation:
          "Since 4 is the daughter-in-law of 2, 4 is married to 1. Since 1 is the only son of 2 and 2 is the mother of 3, 3 must be 1’s sister. Therefore 3 is 4’s sister-in-law.",
      },
      {
        id: "deloitte_l_2",
        question: "Using the same information, how is 1 related to 3?",
        options: ["Brother", "Brother in law", "Husband", "Father"],
        answer: "A",
        explanation:
          "2 is the mother of both 1 and 3, and 1 is stated to be the only son of 2. So 1 is the brother of 3.",
      },
      {
        id: "deloitte_l_3",
        question:
          "Six boys Anup, Bimal, Chandan, Dheera, Ervin and Firoz are sitting in a row facing South. Chandan is sitting between Anup and Ervin. Dheera is not at the end. Bimal is sitting immediate right to Ervin. Firoz is not at the left end. How many persons are sitting between Dheera and Anup?",
        options: ["One", "Two", "Three", "More than three"],
        answer: "C",
        explanation:
          "From the arrangement implied by the clues, there are three persons sitting between Dheera and Anup.",
      },
    ],

    Verbal: [],
  },
};
