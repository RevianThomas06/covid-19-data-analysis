const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

test('checked regional totals reproduce all observations',()=>{
  assert.deepEqual(m.series(),[40,52,66,64,87,112,96,84]);
  assert.equal(m.series('A')[7],35);
});
test('duplicates and blanks require review, zero is valid',()=>{
  assert.deepEqual(m.audit(m.raw).filter(r=>r.status!=='Keep').map(r=>r.status),['Missing','Duplicate']);
  assert.equal(m.audit([{count:0}])[0].status,'Keep');
  assert.equal(m.audit(m.rows).filter(r=>r.status!=='Keep').length,0);
});
test('forecast uses only its training window and measures absolute error',()=>{
  assert.deepEqual(m.forecast([1,3,5],'Linear trend'),[7,9]);
  assert.deepEqual(m.forecast(m.series().slice(0,6),'Last observed'),[112,112]);
  assert.equal(m.compare([96,84],[102,94]).mae,8);
  assert.throws(()=>m.forecast([1,null,3],'Linear trend'));
});
