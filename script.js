
    // 1. Display Current Date & Time
    function showDateTime() {
      const now = new Date();
      document.write("<h3>1. Current Date & Time:</h3>" + now.toString() + "<br><br>");
    }

    // 2. Greet User by Full Name
    function greetUser(firstName, lastName) {
      const fullName = firstName + " " + lastName;
      document.write("<h3>2. Greeting:</h3>Hello, " + fullName + "!<br><br>");
    }

    // 3. Add Two Numbers (User Input)
    function addNumbers() {
      const num1 = +prompt("Enter first number:");
      const num2 = +prompt("Enter second number:");
      const sum = num1 + num2;
      document.write("<h3>3. Sum:</h3>" + sum + "<br><br>");
    }

    // 4. Simple Calculator
    function calculator(num1, num2, operator) {
      let result;
      switch (operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': result = num1 / num2; break;
        default: result = "Invalid operator";
      }
      document.write("<h3>4. Calculator Result:</h3>" + result + "<br><br>");
    }

    // 5. Square of a Number
    function square(num) {
      return num * num;
    }

    // 6. Factorial
    function factorial(n) {
      if (n === 0 || n === 1) return 1;
      return n * factorial(n - 1);
    }

    // 7. Counting
    function countNumbers(start, end) {
      document.write("<h3>7. Counting:</h3>");
      for (let i = start; i <= end; i++) {
        document.write(i + "<br>");
      }
      document.write("<br>");
    }

    // 8. Hypotenuse
    function calculateHypotenuse(base, perpendicular) {
      function calculateSquare(num) {
        return num * num;
      }
      const hypotenuse = Math.sqrt(
        calculateSquare(base) + calculateSquare(perpendicular)
      );
      document.write("<h3>8. Hypotenuse:</h3>" + hypotenuse + "<br><br>");
    }

    // 9. Area of Rectangle
    function areaRectangle(width, height) {
      return width * height;
    }

    // 10. Palindrome Checker
    function isPalindrome(str) {
      const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
      const reversed = cleaned.split('').reverse().join('');
      return cleaned === reversed;
    }

    // 11. Capitalize First Letter of Each Word
    function titleCase(str) {
      return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
    }

    // 12. Find Longest Word
    function findLongestWord(str) {
      const words = str.split(" ");
      let longest = "";
      for (let word of words) {
        if (word.length > longest.length) {
          longest = word;
        }
      }
      return longest;
    }

    // 13. Count Letter
    function countLetter(str, letter) {
      let count = 0;
      for (let char of str) {
        if (char.toLowerCase() === letter.toLowerCase()) count++;
      }
      return count;
    }

    // 14. Circle Geometry
    function calcCircumference(radius) {
      const circumference = 2 * Math.PI * radius;
      document.write("<h3>14. Circumference:</h3>The circumference is " + circumference.toFixed(2) + "<br><br>");
    }

    function calcArea(radius) {
      const area = Math.PI * radius * radius;
      document.write("<h3>14. Area:</h3>The area is " + area.toFixed(2) + "<br><br>");
    }

    showDateTime();                        
    greetUser("Ali", "Khan");                     
    addNumbers();                                    
    calculator(10, 5, '*');                          
    document.write("<h3>5. Square:</h3>" + square(6) + "<br><br>");
    document.write("<h3>6. Factorial:</h3>" + factorial(5) + "<br><br>"); 
    countNumbers(1, 5);                             
    document.write("<h3>9. Area (Values):</h3>" + areaRectangle(5, 10) + "<br>"); 
    let width = 6, height = 7;
    document.write("<h3>9. Area (Variables):</h3>" + areaRectangle(width, height) + "<br><br>"); 
    document.write("<h3>10. Palindrome:</h3>'madam' is palindrome? " + isPalindrome("madam") + "<br><br>");
    document.write("<h3>11. Title Case:</h3>" + titleCase("the quick brown fox") + "<br><br>"); 
    document.write("<h3>12. Longest Word:</h3>" + findLongestWord("Web Development Tutorial") + "<br><br>"); 
    document.write("<h3>13. Count Letter:</h3>Occurrences of 'o' in 'JSResourceS.com': " + countLetter("JSResourceS.com", "o") + "<br><br>");
    calcCircumference(5);                             
    calcArea(5);                                      


    // 15. Power Function (a^b)
    function power(a, b) {
      return Math.pow(a, b);
    }
    document.write("<h3>1. Power:</h3>2^3 = " + power(2, 3) + "<br><br>");

    // 16. Leap Year Checker
    function isLeapYear(year) {
      if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
      }
      return false;
    }
    let year = +prompt("Enter a year to check if it's a leap year:");
    document.write("<h3>2. Leap Year:</h3>" + year + " is " + (isLeapYear(year) ? "a Leap Year" : "not a Leap Year") + "<br><br>");

    // 17. Area of Triangle using 2 functions
    function calculateS(a, b, c) {
      return (a + b + c) / 2;
    }
    function areaOfTriangle(a, b, c) {
      let S = calculateS(a, b, c);
      return Math.sqrt(S * (S - a) * (S - b) * (S - c));
    }
    document.write("<h3>3. Triangle Area:</h3>Area = " + areaOfTriangle(3, 4, 5).toFixed(2) + "<br><br>");

    // 18. Marks – Average and Percentage
    function average(m1, m2, m3) {
      return (m1 + m2 + m3) / 3;
    }
    function percentage(m1, m2, m3) {
      let total = m1 + m2 + m3;
      return (total / 300) * 100;
    }
    function mainFunction(m1, m2, m3) {
      let avg = average(m1, m2, m3);
      let perc = percentage(m1, m2, m3);
      document.write("<h3>4. Marks:</h3>Average: " + avg.toFixed(2) + "<br>Percentage: " + perc.toFixed(2) + "%<br><br>");
    }
    mainFunction(85, 90, 88);

    // 19. Custom indexOf (Single Character)
    function customIndexOf(str, char) {
      for (let i = 0; i < str.length; i++) {
        if (str[i] === char) return i;
      }
      return -1;
    }
    document.write("<h3>5. Custom indexOf:</h3>'hello' index of 'l' is " + customIndexOf("hello", 'l') + "<br><br>");

    // 20. Delete All Vowels from a Sentence
    function deleteVowels(sentence) {
      return sentence.replace(/[aeiouAEIOU]/g, '');
    }
    let sentence = "JavaScript is fun!";
    document.write("<h3>6. Delete Vowels:</h3>Original: " + sentence + "<br>Without Vowels: " + deleteVowels(sentence) + "<br><br>");

    // 21. Count Vowel Pairs Using Switch
    function countVowelPairs(str) {
      let count = 0;
      str = str.toLowerCase();
      for (let i = 0; i < str.length - 1; i++) {
        switch (str[i]) {
          case 'a':
          case 'e':
          case 'i':
          case 'o':
          case 'u':
            switch (str[i + 1]) {
              case 'a':
              case 'e':
              case 'i':
              case 'o':
              case 'u':
                count++;
                break;
            }
            break;
        }
      }
      return count;
    }
    let testStr = "Pleases read this application and give me gratuity";
    document.write("<h3>7. Vowel Pairs:</h3>Vowel Pairs in string: " + countVowelPairs(testStr) + "<br><br>");

    // 22. Distance Converter (km to meters, feet, inches, cm)
    function kmToMeters(km) {
      return km * 1000;
    }
    function kmToFeet(km) {
      return km * 3280.84;
    }
    function kmToInches(km) {
      return km * 39370.1;
    }
    function kmToCentimeters(km) {
      return km * 100000;
    }
    let distance = +prompt("Enter distance between two cities in km:");
    document.write("<h3>8. Distance Conversions:</h3>");
    document.write("Meters: " + kmToMeters(distance) + "<br>");
    document.write("Feet: " + kmToFeet(distance).toFixed(2) + "<br>");
    document.write("Inches: " + kmToInches(distance).toFixed(2) + "<br>");
    document.write("Centimeters: " + kmToCentimeters(distance) + "<br><br>");

    // 23. Overtime Pay Calculator
    function calculateOvertime(hoursWorked) {
      if (hoursWorked <= 40) return 0;
      let overtimeHours = hoursWorked - 40;
      return overtimeHours * 12;
    }
    let hours = +prompt("Enter total hours worked:");
    document.write("<h3>9. Overtime Pay:</h3>Overtime Pay: Rs. " + calculateOvertime(hours) + "<br><br>");

    // 24. Cashier Currency Notes
    function calculateNotes(amount) {
      let hundreds = Math.floor(amount / 100);
      amount %= 100;
      let fifties = Math.floor(amount / 50);
      amount %= 50;
      let tens = Math.floor(amount / 10);
      document.write("<h3>10. Currency Notes:</h3>");
      document.write("100s: " + hundreds + "<br>");
      document.write("50s: " + fifties + "<br>");
      document.write("10s: " + tens + "<br><br>");
    }
    let withdrawAmount = +prompt("Enter amount to withdraw (in hundreds):");
    calculateNotes(withdrawAmount);

