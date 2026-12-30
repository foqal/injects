"use strict";

exports.IDENTITY = item => item;
exports.IDENTITY_TRUE = () => true;
exports.IDENTITY_NOT_NULL = item => item != null && item != undefined;