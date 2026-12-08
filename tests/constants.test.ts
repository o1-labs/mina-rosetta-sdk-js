import test from 'node:test';
import assert from 'node:assert/strict';

import { OperationType } from '../src/index.js';

// The operation types `mina-rosetta` returns: `name` in
// src/lib/rosetta_lib/operation_types.ml in the mina repository, which is also
// the `allow.operation_types` list of `/network/options`.
const SERVER_OPERATION_TYPES = [
  'fee_payer_dec',
  'fee_receiver_inc',
  'coinbase_inc',
  'account_creation_fee_via_payment',
  'account_creation_fee_via_fee_receiver',
  'payment_source_dec',
  'payment_receiver_inc',
  'fee_payment',
  'delegate_change',
  'zkapp_fee_payer_dec',
  'zkapp_balance_update',
  'account_creation_fee_via_zkapp',
];

test('OperationType lists exactly the operation types the server returns', () => {
  assert.deepEqual(
    Object.values(OperationType).sort(),
    [...SERVER_OPERATION_TYPES].sort(),
  );
});
