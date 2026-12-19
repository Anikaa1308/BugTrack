// backend/test-issue.js
const Issue = require('./models/Issue');

async function runTests() {
  console.log('🧪 Running Issue schema validation tests...\n');

  // 1. A valid issue document can be created.
  const validIssue = new Issue({
    title: 'Valid Issue Title',
    description: 'This is a complete issue description.',
    priority: 'High',
    category: 'Feature',
    status: 'In Progress',
  });

  try {
    await validIssue.validate();
    console.log('✅ Test 1 passed: Valid issue created and validates successfully.');
  } catch (err) {
    console.error('❌ Test 1 failed:', err.message);
  }

  // 2. Default priority, category and status values are applied when omitted.
  const defaults = new Issue({
    title: 'Default Values Test',
    description: 'Only required fields provided.',
  });

  try {
    await defaults.validate();
    console.log('✅ Test 2 passed: Defaults applied correctly.');
    console.log(`   - priority: ${defaults.priority} (expected: Medium)`);
    console.log(`   - category: ${defaults.category} (expected: Bug)`);
    console.log(`   - status: ${defaults.status} (expected: Open)`);

    // Verify actual values match expectations
    const expected = {
      priority: 'Medium',
      category: 'Bug',
      status: 'Open',
    };
    const mismatches = Object.entries(expected).filter(([key, value]) => defaults[key] !== value);
    if (mismatches.length > 0) {
      console.error('❌ Test 2 failed: Default values do not match expected defaults.');
      mismatches.forEach(([key, value]) => console.error(`     ${key}: expected ${value}, got ${defaults[key]}`));
    }
  } catch (err) {
    console.error('❌ Test 2 failed:', err.message);
  }

  // 3. Missing title triggers a validation error.
  const missingTitle = new Issue({
    description: 'Description without title',
  });

  try {
    await missingTitle.validate();
    console.error('❌ Test 3 failed: Should have rejected missing title.');
  } catch (err) {
    console.log('✅ Test 3 passed: Missing title correctly rejected.');
    console.log(`   Validation error message: ${err.message}`);
  }

  // 4. Missing description triggers a validation error.
  const missingDesc = new Issue({
    title: 'Title only',
  });

  try {
    await missingDesc.validate();
    console.error('❌ Test 4 failed: Should have rejected missing description.');
  } catch (err) {
    console.log('✅ Test 4 passed: Missing description correctly rejected.');
    console.log(`   Validation error message: ${err.message}`);
  }

  // 5. An invalid priority value triggers a validation error.
  const invalidPriority = new Issue({
    title: 'Invalid Priority',
    description: 'Description with bad priority',
    priority: 'VeryHigh', // Not in enum: Low, Medium, High
  });

  try {
    await invalidPriority.validate();
    console.error('❌ Test 5 failed: Should have rejected invalid priority.');
  } catch (err) {
    console.log('✅ Test 5 passed: Invalid priority correctly rejected.');
    console.log(`   Validation error message: ${err.message}`);
  }
}

// Run the tests
runTests().catch(err => {
  console.error('❌ Unexpected error while running tests:', err);
});
