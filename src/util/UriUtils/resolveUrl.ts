/*
 * Copyright (c) 2023 Jiovan Ltd. All rights reserved.
 *
 * Licensed under the MIT License (the "License")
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
 * Resolves a url string into a normalized absolute url if it uses an allowed protocol.
 *
 * By default only `http:` and `https:` are allowed, so unsafe schemes such as
 * `javascript:` or `data:` are rejected.
 *
 * @param value The url string to resolve
 * @param protocols Allowed protocols, including the trailing colon (default: `['http:', 'https:']`)
 *
 * @returns The normalized url, or `undefined` if the input is empty, malformed, or uses a disallowed protocol
 *
 * @author David Hsing
 *
 * @example
 * ```ts
 * resolveUrl('https://example.com/path');                 // 'https://example.com/path'
 * resolveUrl('javascript:alert(1)');                      // undefined
 * resolveUrl('ftp://example.com');                        // undefined
 * resolveUrl('ftp://example.com', ['ftp:']);              // 'ftp://example.com'
 * resolveUrl(undefined);                                  // undefined
 * ```
 */
export function resolveUrl(value?: string | null, protocols?: readonly string[]): string | undefined {
    if (!value) {
        return undefined;
    }
    try {
        const parsed = new URL(value);
        const allowed = protocols ?? ['http:', 'https:'];
        return allowed.includes(parsed.protocol) ? parsed.href : undefined;
    } catch {
        return undefined;
    }
}
