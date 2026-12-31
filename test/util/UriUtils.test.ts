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


import { UriUtils } from '@jiovan-labs/ts-lang-utils';


describe('UriUtils.test', () => {
    test('Testing appendParam', () => {
        expect(UriUtils.appendParam(undefined, 'foo=bar')).toBe('foo=bar');
        expect(UriUtils.appendParam('jiovan.com/donation', undefined)).toBe('jiovan.com/donation');
        expect(UriUtils.appendParam('jiovan.com/donation', 'foo=bar')).toBe('jiovan.com/donation?foo=bar');
        expect(UriUtils.appendParam('jiovan.com/donation?from=today', 'foo=bar')).toBe('jiovan.com/donation?from=today&foo=bar');
    });

    test('Testing isHttp', () => {
        expect(UriUtils.isHttp('http://example.com')).toBe(true);
        expect(UriUtils.isHttp('HTTP://EXAMPLE.COM')).toBe(true);
        expect(UriUtils.isHttp('Http://Example.Com')).toBe(true);
        expect(UriUtils.isHttp('https://example.com')).toBe(false);
        expect(UriUtils.isHttp('HTTPS://EXAMPLE.COM')).toBe(false);
        expect(UriUtils.isHttp('ftp://example.com')).toBe(false);
        expect(UriUtils.isHttp(undefined)).toBe(false);
        expect(UriUtils.isHttp(null)).toBe(false);
        expect(UriUtils.isHttp('')).toBe(false);
    });

    test('Testing isHttps', () => {
        expect(UriUtils.isHttps('https://example.com')).toBe(true);
        expect(UriUtils.isHttps('HTTPS://EXAMPLE.COM')).toBe(true);
        expect(UriUtils.isHttps('Https://Example.Com')).toBe(true);
        expect(UriUtils.isHttps('http://example.com')).toBe(false);
        expect(UriUtils.isHttps('HTTP://EXAMPLE.COM')).toBe(false);
        expect(UriUtils.isHttps('ftp://example.com')).toBe(false);
        expect(UriUtils.isHttps(undefined)).toBe(false);
        expect(UriUtils.isHttps(null)).toBe(false);
        expect(UriUtils.isHttps('')).toBe(false);
    });

    test('Testing resolveUrl', () => {
        expect(UriUtils.resolveUrl('https://github.com/jiovan-labs/wonder-admin-react')).toBe('https://github.com/jiovan-labs/wonder-admin-react');
        expect(UriUtils.resolveUrl('HTTP://EXAMPLE.COM/Path?a=1')).toBe('http://example.com/Path?a=1');
        expect(UriUtils.resolveUrl('javascript:alert(1)')).toBeUndefined();
        expect(UriUtils.resolveUrl('data:text/html,hello')).toBeUndefined();
        expect(UriUtils.resolveUrl('ftp://example.com')).toBeUndefined();
        expect(UriUtils.resolveUrl('ftp://example.com', ['ftp:'])).toBe('ftp://example.com/');
        expect(UriUtils.resolveUrl('/dashboard')).toBeUndefined();
        expect(UriUtils.resolveUrl('not a url')).toBeUndefined();
        expect(UriUtils.resolveUrl(undefined)).toBeUndefined();
        expect(UriUtils.resolveUrl(null)).toBeUndefined();
        expect(UriUtils.resolveUrl('')).toBeUndefined();
    });
});
