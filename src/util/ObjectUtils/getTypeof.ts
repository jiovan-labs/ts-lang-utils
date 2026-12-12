/*
 * Copyright (c) 2023 Jiovan Ltd. All rights reserved.
 *
 * Licensed under the MIT License.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 */


/**
 * Returns the type of the given value, with corrections for null and array
 *
 * Unlike the native `typeof`, this function returns 'null' for null and 'array' for arrays
 *
 * @param value The value to inspect
 *
 * @returns the type of the given value
 *
 * @author David Hsing
 *
 * @example
 * ```ts
 * getTypeof(null);    // 'null'
 * getTypeof([]);    // 'array'
 * getTypeof('foobar');    // 'string'
 * getTypeof({foo: 'bar'});    // 'object'
 * ```
 */
export function getTypeof(value: unknown): string {
    if (value === null) {
        return 'null';
    }
    if (Array.isArray(value)) {
        return 'array';
    }
    return typeof value;
}
