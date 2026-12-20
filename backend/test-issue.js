
const Issue = require('./models/Issue');

async function runTest(name, testFunction) {
  try {
    await testFunction();
    console.log(`PASS: ${name}`);
    return true;
  } catch (error) {
    console.error(`FAIL: ${name}`);
    console.error(`     ${error.message}`);
    return false;
  }
}

async function runTests() {
  console.log('\nRunning BugTrack Issue Model Tests...\n');

  let passed = 0;
  let failed = 0;

  const tests = [
    {
      name: 'Valid issue passes validation',
      run: async () => {
        const issue = new Issue({
          title: 'Valid Issue',
          description: 'This is a valid issue description.',
          priority: 'High',
          category: 'Feature',
          status: 'In Progress',
        });

        await issue.validate();
      },
    },
    {
      name: 'Default values are assigned correctly',
      run: async () => {
        const issue = new Issue({
          title: 'Default Values Test',
          description: 'Testing default values.',
        });

        await issue.validate();

        if (
          issue.priority !== 'Medium' ||
          issue.category !== 'Bug' ||
          issue.status !== 'Open'
        ) {
          throw new Error('Incorrect default values assigned.');
        }
      },
    },
    {
      name: 'Missing title is rejected',
      run: async () => {
        const issue = new Issue({
          description: 'Description without title.',
        });

        await issue.validate().then(
          () => {
            throw new Error('Expected title validation to fail.');
          },
          (error) => {
            if (!error.errors?.title) throw error;
          }
        );
      },
    },
    {
      name: 'Missing description is rejected',
      run: async () => {
        const issue = new Issue({
          title: 'Title without description',
        });

        await issue.validate().then(
          () => {
            throw new Error('Expected description validation to fail.');
          },
          (error) => {
            if (!error.errors?.description) throw error;
          }
        );
      },
    },
    {
      name: 'Invalid priority is rejected',
      run: async () => {
        const issue = new Issue({
          title: 'Invalid Priority',
          description: 'Testing invalid priority.',
          priority: 'VeryHigh',
        });

        await issue.validate().then(
          () => {
            throw new Error('Expected priority validation to fail.');
          },
          (error) => {
            if (!error.errors?.priority) throw error;
          }
        );
      },
    },
  ];

  for (const test of tests) {
    const success = await runTest(test.name, test.run);

    if (success) {
      passed++;
    } else {
      failed++;
    }
  }

  console.log('\n------------------------------');
  console.log(`Tests passed: ${passed}`);
  console.log(`Tests failed: ${failed}`);
  console.log('------------------------------\n');

  if (failed > 0) {
    process.exitCode = 1;
  } else {
    console.log('All tests passed!');
  }
}

runTests().catch((error) => {
  console.error('Unexpected test error:', error);
  process.exitCode = 1;
});
