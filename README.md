# 'Unit Tests with Jest'
## csc-308-lab-1-jest

### Question #1. There's a bug in the containsNumber() function. Was your test suite able to catch it?
#### Yes, my test suite was able to catch it. After reviewing the error, it seems that the funciton incorrectly returns 'true' when given a string containing only a space. The following test case exposed the bug: 

#### test('containsNumbers: string with space should be false', () => {
#####  expect(myFunctions.containsNumbers(" ")).toBe(false);
##### });

### 2. Submission Description!
#### The submission includes two files: 'sample-functions.js' and 'sample-functions.test.js'. The file named 'sample-functions.js' contains the implementation of the 'div()' and 'cantainsNumbers()' functions, along with their respective export statements. While the file named 'sample-functions.test.js' contains all the Jest unit tests for both of the functions on this assignment. In order to test the file, once you're in the project, you need to execute the command 'npm test'. Following the lab description and instructions, this project only required Jest as a dependency.
