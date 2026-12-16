'use strict';
// Drop-in replacement for buffer-equal-constant-time@1.0.1 (used by jwa -> jws -> jsonwebtoken).
// The original reads SlowBuffer.prototype at load time; SlowBuffer was removed in Node 26,
// so it throws on require. Same exported API, without SlowBuffer.
var Buffer = require('buffer').Buffer;
var timingSafeEqual = require('crypto').timingSafeEqual;

function bufferEq(a, b) {
  if (!Buffer.isBuffer(a) || !Buffer.isBuffer(b)) return false;
  // Length is not secret; the original also returns early on mismatch.
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

var origBufEqual = Buffer.prototype.equal;

bufferEq.install = function () {
  Buffer.prototype.equal = function equal(that) {
    return bufferEq(this, that);
  };
};

bufferEq.restore = function () {
  Buffer.prototype.equal = origBufEqual;
};

module.exports = bufferEq;
