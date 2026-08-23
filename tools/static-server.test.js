var assert = require('node:assert/strict');
var path = require('node:path');
var test = require('node:test');
var server = require('../stackblitz-server');

var root = path.resolve(__dirname, '..');

test('static paths stay inside the playground root', function () {
  assert.equal(server.safeFilePath('/index.html'), path.join(root, 'index.html'));
  assert.equal(server.safeFilePath('/node_modules/@angular/core/package.json'), path.join(root, 'node_modules/@angular/core/package.json'));
});

test('static paths reject traversal and malformed input', function () {
  assert.equal(server.safeFilePath('/%2e%2e/package.json'), null);
  assert.equal(server.safeFilePath('/..\\package.json'), null);
  assert.equal(server.safeFilePath('/%00.js'), null);
  assert.equal(server.safeFilePath('/%E0%A4%A'), null);
  assert.equal(server.safeFilePath('/<script>.js'), null);
});
