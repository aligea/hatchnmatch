/**
 * Global Function
 * @param {type} $w
 * @returns {undefined}
 */
(function ($w) {
    function clickable(onClick) {
        var self = this;
        var onButtonDown = function () {
            this.alpha = 0.8;
        };
        var onButtonUp = function () {
            this.alpha = 1;
        };
        var noop = function () {
            if (typeof this.callback === 'function') {
                self.callback();
            } else {
                $w.console.log(self.callback);
            }
            //$w.console.info('button click/tap');

            if ($w.GameSound) {
                $w.GameSound('click');
            }
        };

        self.interactive = true;
        // set the mousedown and touchstart callback...
        self.on('mousedown', onButtonDown);
        self.on('touchstart', onButtonDown);
        // set the mouseup and touchend callback...
        self.on('mouseup', onButtonUp);
        self.on('touchend', onButtonUp);
        self.on('mouseupoutside', onButtonUp);
        self.on('touchendoutside', onButtonUp);
        self.tap = noop;
        self.click = noop;
        self.callback = onClick;
    }

    $w.PIXI.Sprite.prototype.callback = function () { };

    /**
     * Untuk membuat sprite menjadi button
     * @param {function} onClick
     */
    $w.PIXI.Sprite.prototype.clickable = clickable;

    $w.PIXI.Container.prototype.clickable = clickable;

    /**
     * Untuk memunculkan default confirm box
     * @param {string} text
     * @param {function} callback
     * @returns {undefined}
     */
    $w.showConfirm = function (text, callback) {
        if ($w.navigator.notification && $w.navigator.notification.confirm) {
            $w.navigator.notification.confirm(text, function (confirm) {
                if (Number(confirm) === 1 && typeof callback === 'function') {
                    callback();
                }
            }, 'Confirmation', ['OK', 'Cancel']);
        } else {
            var konfirm = $w.confirm(text);
            if (konfirm && typeof callback === 'function') {
                callback();
            }
        }
    };

    /**
     * Untuk mengubah posisi index di dalam array
     * @param {type} old_index
     * @param {type} new_index
     * @returns {Array.prototype}
     */
    Array.prototype.move = function (old_index, new_index) {
        if (new_index >= this.length) {
            var k = new_index - this.length;
            while ((k--) + 1) {
                this.push(undefined);
            }
        }
        this.splice(new_index, 0, this.splice(old_index, 1)[0]);
        return this; // for testing purposes
    };

    /**
     * Array Equals
     * @returns {undefined}
     */
    (function () {
        // Warn if overriding existing method
        if (Array.prototype.equals)
            $w.console.warn("Overriding existing Array.prototype.equals. Possible causes: New API defines the method, there's a framework conflict or you've got double inclusions in your code.");
        // attach the .equals method to Array's prototype to call it on any array
        Array.prototype.equals = function (array) {
            // if the other array is a falsy value, return
            if (!array)
                return false;

            // compare lengths - can save a lot of time 
            if (this.length !== array.length)
                return false;

            for (var i = 0, l = this.length; i < l; i++) {
                // Check if we have nested arrays
                if (this[i] instanceof Array && array[i] instanceof Array) {
                    // recurse into the nested arrays
                    if (!this[i].equals(array[i]))
                        return false;
                } else if (this[i] !== array[i]) {
                    // Warning - two different object instances will never be equal: {x:20} != {x:20}
                    return false;
                }
            }
            return true;
        };
        // Hide method from for-in loops
        Object.defineProperty(Array.prototype, "equals", {enumerable: false});
    })();

    /**
     * Array IndexOf
     * @returns {undefined}
     */
    (function () {
        // Production steps of ECMA-262, Edition 5, 15.4.4.14
        // Reference: http://es5.github.io/#x15.4.4.14
        if (!Array.prototype.indexOf) {
            Array.prototype.indexOf = function (searchElement, fromIndex) {

                var k;

                // 1. Let o be the result of calling ToObject passing
                //    the this value as the argument.
                if (this === null) {
                    throw new TypeError('"this" is null or not defined');
                }

                var o = Object(this);

                // 2. Let lenValue be the result of calling the Get
                //    internal method of o with the argument "length".
                // 3. Let len be ToUint32(lenValue).
                var len = o.length >>> 0;

                // 4. If len is 0, return -1.
                if (len === 0) {
                    return -1;
                }

                // 5. If argument fromIndex was passed let n be
                //    ToInteger(fromIndex); else let n be 0.
                var n = fromIndex | 0;

                // 6. If n >= len, return -1.
                if (n >= len) {
                    return -1;
                }

                // 7. If n >= 0, then Let k be n.
                // 8. Else, n<0, Let k be len - abs(n).
                //    If k is less than 0, then let k be 0.
                k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);

                // 9. Repeat, while k < len
                while (k < len) {
                    // a. Let Pk be ToString(k).
                    //   This is implicit for LHS operands of the in operator
                    // b. Let kPresent be the result of calling the
                    //    HasProperty internal method of o with argument Pk.
                    //   This step can be combined with c
                    // c. If kPresent is true, then
                    //    i.  Let elementK be the result of calling the Get
                    //        internal method of o with the argument ToString(k).
                    //   ii.  Let same be the result of applying the
                    //        Strict Equality Comparison Algorithm to
                    //        searchElement and elementK.
                    //  iii.  If same is true, return k.
                    if (k in o && o[k] === searchElement) {
                        return k;
                    }
                    k++;
                }
                return -1;
            };
        }
    })();
})(this);