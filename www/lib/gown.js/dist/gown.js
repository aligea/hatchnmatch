/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId])
/******/ 			return installedModules[moduleId].exports;
/******/
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// identity function for calling harmony imports with the correct context
/******/ 	__webpack_require__.i = function(value) { return value; };
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, {
/******/ 				configurable: false,
/******/ 				enumerable: true,
/******/ 				get: getter
/******/ 			});
/******/ 		}
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = 58);
/******/ })
/************************************************************************/
/******/ ([
/* 0 */
/***/ (function(module, exports, __webpack_require__) {

var Button = __webpack_require__(4);

/**
 * basic button that has a selected state which indicates if the button
 * is pressed or not.
 *
 * @class ToggleButton
 * @extends GOWN.Button
 * @memberof GOWN
 * @constructor
 */
function ToggleButton(theme, skinName) {
    skinName = skinName || ToggleButton.SKIN_NAME;
    this._validStates = ToggleButton.stateNames;
    Button.call(this, theme, skinName);

    /**
     * The pressed state of the Button
     *
     * @property selected
     * @type Boolean
     */
    this._selected = false;
}

ToggleButton.prototype = Object.create( Button.prototype );
ToggleButton.prototype.constructor = ToggleButton;
module.exports = ToggleButton;

/**
 * Dispatched when the button is selected or deselected either
 * programmatically or as a result of user interaction.The value of the
 * <code>selected</code> property indicates whether the button is selected.
 * or not.
 */
ToggleButton.CHANGE = 'change';

ToggleButton.SKIN_NAME = 'toggle_button';

ToggleButton.SELECTED_UP = 'selected_up';
ToggleButton.SELECTED_DOWN = 'selected_down';
ToggleButton.SELECTED_HOVER = 'selected_hover';

ToggleButton.stateNames = Button.stateNames.concat([
    ToggleButton.SELECTED_UP,
    ToggleButton.SELECTED_DOWN,
    ToggleButton.SELECTED_HOVER]);


var originalCurrentState = Object.getOwnPropertyDescriptor(Button.prototype, 'currentState');

/**
 * The current state (one of _validStates)
 *
 * @property currentState
 * @type String
 */
Object.defineProperty(ToggleButton.prototype, 'currentState',{
    get: function() {
        return this._currentState;
    },
    set: function(value) {
        if (this._selected) {
            value = 'selected_' + value;
        }
        originalCurrentState.set.call(this, value);
    }
});

/**
 * set selection state
 * @param selected {bool} value of selection
 * @param emit {bool=false} set to true if you want to emit the change signal
 *        (used to prevent infinite loop in ToggleGroup)
 */
ToggleButton.prototype.setSelected = function(selected, emit) {
    var state = this._currentState;
    this.invalidState = this._selected !== selected || this.invalidState;
    if (state.indexOf('selected_') === 0) {
        state = state.substr(9, state.length);
    }
    if (this._selected !== selected) {
        this._selected = selected;
        if (emit) {
            this.emit(ToggleButton.CHANGE, this, selected);
        }
    }
    this._pressed = false; //to prevent toggling on touch/mouse up
    this.currentState = state;
};

/**
 * Indicate if the button is selected (pressed)
 *
 * @property selected
 * @type Boolean
 */
Object.defineProperty(ToggleButton.prototype, 'selected', {
    set: function(selected) {
        this.setSelected(selected, true);
    },
    get: function() {
        return this._selected;
    }
});

/**
 * toggle state
 */
ToggleButton.prototype.toggle = function() {
    this.selected = !this._selected;
};


ToggleButton.prototype.buttonHandleEvent = Button.prototype.handleEvent;

/**
 * handle Touch/Tab Event
 * @method handleEvent
 * @param {Object} type the type of the press/touch.
 * @protected
 **/
ToggleButton.prototype.handleEvent = function(type) {
    if (!this._enabled) {
        return;
    }
    this.buttonHandleEvent(type);
    if (type === Button.UP && this._over) {
        this.toggle();
    }
};


/**
 * fallback skin if other skin does not exist (e.g. if a mobile theme
 * that does not provide a "hover" state is used on a desktop system)
 *
 * @property skinFallback
 * @type String
 */
Object.defineProperty(ToggleButton.prototype, 'skinFallback', {
    get: function() {
        var selected = '';
        if (this._currentState && this._currentState.indexOf('selected_') === 0) {
            selected = 'selected_';
        }
        return selected + this._skinFallback;
    },
    set: function(value) {
        this._skinFallback = value;
    }
});


/***/ }),
/* 1 */
/***/ (function(module, exports) {

/**
 * shape base class
 *
 * @class Shape
 * @extends PIXI.Graphics
 * @memberof GOWN.shapes
 * @constructor
 */
function Shape(color, alpha, width, height) {
    PIXI.Graphics.call(this);
    this._color = color;
    this._alpha = alpha || 1.0;
    this._width = width;
    this._height = height;
    this._borderAlpha = 1.0;
    this.invalid = true;
}

Shape.prototype = Object.create( PIXI.Graphics.prototype );
Shape.prototype.constructor = Shape;
module.exports = Shape;

// setter/getter
/**
 * The width of the shape, setting this will redraw the component.
 *
 * @property width
 * @type Number
 */
Object.defineProperty(Shape.prototype, 'width', {
    get: function() {
        return this._width;
    },
    set: function(width) {
        this._width = width;
        this.invalid = true;
    }
});

/**
 * The height of the shape, setting this will redraw the component.
 *
 * @property height
 * @type Number
 */
Object.defineProperty(Shape.prototype, 'height', {
    get: function() {
        return this._height;
    },
    set: function(height) {
        this._height = height;
        this.invalid = true;
    }
});

/**
 * The fill color of the shape, setting this will redraw the component.
 *
 * setting the color to a negative value or 'null' the shape will not be filled
 * (comes in handy when you only want to draw the border).
 *
 * @property color
 * @type Number
 */

Object.defineProperty(Shape.prototype, 'color', {
    get: function() {
        return this._color;
    },
    set: function(color) {
        this._color = color;
        this.invalid = true;
    }
});

/**
 * The alpha of the shape, setting this will redraw the component.
 *
 * @property alpha
 * @type Number
 */

Object.defineProperty(Shape.prototype, 'alpha', {
    get: function() {
        return this._alpha;
    },
    set: function(alpha) {
        this._alpha = alpha;
        this.invalid = true;
    }
});

/**
 * apply the color to the shape (called during redraw)
 *
 * @method applyColor
 */
Shape.prototype.applyColor = function() {
    if (this.color > 0 && typeof this.color !== null) {
        this.beginFill(this.color, this.alpha);
    }
};

/**
 * apply the border around shape (called during redraw)
 *
 * @method drawBorder
 */
Shape.prototype.drawBorder = function() {
    if (this.border) {
        this.lineStyle(this.border, this.borderColor, this.borderAlpha);
    }
};

/**
 * change border color of shape
 *
 * @property borderColor
 * @type Number (color)
 */
Object.defineProperty(Shape.prototype, 'borderColor', {
    get: function() {
        return this._borderColor;
    },
    set: function(borderColor) {
        this._borderColor = borderColor;
        this.invalid = true;
    }
});

/**
 * change border alpha of shape (between 0.0 - 1.0)
 *
 * @property borderAlpha
 * @type Number (alpha)
 */
Object.defineProperty(Shape.prototype, 'borderAlpha', {
    get: function() {
        return this._borderAlpha;
    },
    set: function(borderAlpha) {
        this._borderAlpha = borderAlpha;
        this.invalid = true;
    }
});

/**
 * change border size
 *
 * @property border
 * @type Number (size in pixel)
 */
Object.defineProperty(Shape.prototype, 'border', {
    get: function() {
        return this._border;
    },
    set: function(border) {
        this._border = border;
        this.invalid = true;
    }
});

/**
 * draw the shape during redraw. defaults to a simple rect
 *
 * @method _drawShape
 * @private
 */
Shape.prototype._drawShape = function() {
    // default shape is a rect
    this.drawRect(
        Math.min(this._width, 0),
        Math.min(this._height, 0),
        Math.abs(this._width),
        Math.abs(this._height));
};


Shape.prototype.updateTransform = function() {
    this.redraw();

    PIXI.Graphics.prototype.updateTransform.call(this);
};


/**
 * update before draw call
 * redraw control for current state from theme
 *
 * @method redraw
 */
Shape.prototype.redraw = function() {
    if(!this.invalid) {
        return;
    }

    this.clear();
    this.applyColor();
    this.drawBorder();
    this._drawShape();

    this.invalid = false;
};


/***/ }),
/* 2 */
/***/ (function(module, exports, __webpack_require__) {

var resizeScaling = __webpack_require__(29);
var mixin = __webpack_require__(27);

/**
 * base for all UI controls (see ../controls/)
 *
 * based on pixi-DisplayContainer that supports adding children, so all
 * controls are container
 * @class Control
 * @extends PIXI.Container
 * @memberof GOWN
 * @constructor
 */
function Control() {
    PIXI.Container.call(this);
    this.enabled = this.enabled !== false;
    // assume all controls are interactive
    this.interactive = true;

    this.initResizeScaling();
}

Control.prototype = Object.create( PIXI.Container.prototype );
Control.prototype.constructor = Control;
module.exports = Control;

/**
 * change the theme (every control can have a theme, even if it does not
 * inherit Skinable, e.g. if there is only some color in the skin that will
 * be taken or if it has some skinable components as children)
 *
 * @method setTheme
 * @param theme the new theme {Theme}
 */
Control.prototype.setTheme = function(theme) {
    if (theme === this.theme && theme) {
        return;
    }

    this.theme = theme;
    this.invalidSkin = true;
};

Control.prototype.updateTransformContainer = PIXI.Container.prototype.updateTransform;
/**
 * PIXI method to update the object transform for rendering
 * Used to call redraw() before rendering
 *
 * @method updateTransform
 */
Control.prototype.updateTransform = function() {
    if (!this.parent) {
        return;
    }
    if (this.redraw) {
        this.redraw();
    }
    this.updateTransformContainer();
};

/**
 * get local mouse position from PIXI.InteractionData
 *
 * @method mousePos
 * @returns {PIXI.Point}
 */
Control.prototype.mousePos = function(e) {
    return e.data.getLocalPosition(this);
};

/**
 * Enables/Disables the control.
 * (not implemented yet)
 *
 * @property enabled
 * @type Boolean
 */
Object.defineProperty(Control.prototype, 'enabled', {
    get: function() {
        return this._enabled;
    },
    set: function(value) {
        this._enabled = value;
    }
});

mixin(Control.prototype, resizeScaling);


/***/ }),
/* 3 */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var has = Object.prototype.hasOwnProperty
  , prefix = '~';

/**
 * Constructor to create a storage for our `EE` objects.
 * An `Events` instance is a plain object whose properties are event names.
 *
 * @constructor
 * @api private
 */
function Events() {}

//
// We try to not inherit from `Object.prototype`. In some engines creating an
// instance in this way is faster than calling `Object.create(null)` directly.
// If `Object.create(null)` is not supported we prefix the event names with a
// character to make sure that the built-in object properties are not
// overridden or used as an attack vector.
//
if (Object.create) {
  Events.prototype = Object.create(null);

  //
  // This hack is needed because the `__proto__` property is still inherited in
  // some old browsers like Android 4, iPhone 5.1, Opera 11 and Safari 5.
  //
  if (!new Events().__proto__) prefix = false;
}

/**
 * Representation of a single event listener.
 *
 * @param {Function} fn The listener function.
 * @param {Mixed} context The context to invoke the listener with.
 * @param {Boolean} [once=false] Specify if the listener is a one-time listener.
 * @constructor
 * @api private
 */
function EE(fn, context, once) {
  this.fn = fn;
  this.context = context;
  this.once = once || false;
}

/**
 * Minimal `EventEmitter` interface that is molded against the Node.js
 * `EventEmitter` interface.
 *
 * @constructor
 * @api public
 */
function EventEmitter() {
  this._events = new Events();
  this._eventsCount = 0;
}

/**
 * Return an array listing the events for which the emitter has registered
 * listeners.
 *
 * @returns {Array}
 * @api public
 */
EventEmitter.prototype.eventNames = function eventNames() {
  var names = []
    , events
    , name;

  if (this._eventsCount === 0) return names;

  for (name in (events = this._events)) {
    if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
  }

  if (Object.getOwnPropertySymbols) {
    return names.concat(Object.getOwnPropertySymbols(events));
  }

  return names;
};

/**
 * Return the listeners registered for a given event.
 *
 * @param {String|Symbol} event The event name.
 * @param {Boolean} exists Only check if there are listeners.
 * @returns {Array|Boolean}
 * @api public
 */
EventEmitter.prototype.listeners = function listeners(event, exists) {
  var evt = prefix ? prefix + event : event
    , available = this._events[evt];

  if (exists) return !!available;
  if (!available) return [];
  if (available.fn) return [available.fn];

  for (var i = 0, l = available.length, ee = new Array(l); i < l; i++) {
    ee[i] = available[i].fn;
  }

  return ee;
};

/**
 * Calls each of the listeners registered for a given event.
 *
 * @param {String|Symbol} event The event name.
 * @returns {Boolean} `true` if the event had listeners, else `false`.
 * @api public
 */
EventEmitter.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
  var evt = prefix ? prefix + event : event;

  if (!this._events[evt]) return false;

  var listeners = this._events[evt]
    , len = arguments.length
    , args
    , i;

  if (listeners.fn) {
    if (listeners.once) this.removeListener(event, listeners.fn, undefined, true);

    switch (len) {
      case 1: return listeners.fn.call(listeners.context), true;
      case 2: return listeners.fn.call(listeners.context, a1), true;
      case 3: return listeners.fn.call(listeners.context, a1, a2), true;
      case 4: return listeners.fn.call(listeners.context, a1, a2, a3), true;
      case 5: return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
      case 6: return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
    }

    for (i = 1, args = new Array(len -1); i < len; i++) {
      args[i - 1] = arguments[i];
    }

    listeners.fn.apply(listeners.context, args);
  } else {
    var length = listeners.length
      , j;

    for (i = 0; i < length; i++) {
      if (listeners[i].once) this.removeListener(event, listeners[i].fn, undefined, true);

      switch (len) {
        case 1: listeners[i].fn.call(listeners[i].context); break;
        case 2: listeners[i].fn.call(listeners[i].context, a1); break;
        case 3: listeners[i].fn.call(listeners[i].context, a1, a2); break;
        case 4: listeners[i].fn.call(listeners[i].context, a1, a2, a3); break;
        default:
          if (!args) for (j = 1, args = new Array(len -1); j < len; j++) {
            args[j - 1] = arguments[j];
          }

          listeners[i].fn.apply(listeners[i].context, args);
      }
    }
  }

  return true;
};

/**
 * Add a listener for a given event.
 *
 * @param {String|Symbol} event The event name.
 * @param {Function} fn The listener function.
 * @param {Mixed} [context=this] The context to invoke the listener with.
 * @returns {EventEmitter} `this`.
 * @api public
 */
EventEmitter.prototype.on = function on(event, fn, context) {
  var listener = new EE(fn, context || this)
    , evt = prefix ? prefix + event : event;

  if (!this._events[evt]) this._events[evt] = listener, this._eventsCount++;
  else if (!this._events[evt].fn) this._events[evt].push(listener);
  else this._events[evt] = [this._events[evt], listener];

  return this;
};

/**
 * Add a one-time listener for a given event.
 *
 * @param {String|Symbol} event The event name.
 * @param {Function} fn The listener function.
 * @param {Mixed} [context=this] The context to invoke the listener with.
 * @returns {EventEmitter} `this`.
 * @api public
 */
EventEmitter.prototype.once = function once(event, fn, context) {
  var listener = new EE(fn, context || this, true)
    , evt = prefix ? prefix + event : event;

  if (!this._events[evt]) this._events[evt] = listener, this._eventsCount++;
  else if (!this._events[evt].fn) this._events[evt].push(listener);
  else this._events[evt] = [this._events[evt], listener];

  return this;
};

/**
 * Remove the listeners of a given event.
 *
 * @param {String|Symbol} event The event name.
 * @param {Function} fn Only remove the listeners that match this function.
 * @param {Mixed} context Only remove the listeners that have this context.
 * @param {Boolean} once Only remove one-time listeners.
 * @returns {EventEmitter} `this`.
 * @api public
 */
EventEmitter.prototype.removeListener = function removeListener(event, fn, context, once) {
  var evt = prefix ? prefix + event : event;

  if (!this._events[evt]) return this;
  if (!fn) {
    if (--this._eventsCount === 0) this._events = new Events();
    else delete this._events[evt];
    return this;
  }

  var listeners = this._events[evt];

  if (listeners.fn) {
    if (
         listeners.fn === fn
      && (!once || listeners.once)
      && (!context || listeners.context === context)
    ) {
      if (--this._eventsCount === 0) this._events = new Events();
      else delete this._events[evt];
    }
  } else {
    for (var i = 0, events = [], length = listeners.length; i < length; i++) {
      if (
           listeners[i].fn !== fn
        || (once && !listeners[i].once)
        || (context && listeners[i].context !== context)
      ) {
        events.push(listeners[i]);
      }
    }

    //
    // Reset the array, or remove it completely if we have no more listeners.
    //
    if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
    else if (--this._eventsCount === 0) this._events = new Events();
    else delete this._events[evt];
  }

  return this;
};

/**
 * Remove all listeners, or those of the specified event.
 *
 * @param {String|Symbol} [event] The event name.
 * @returns {EventEmitter} `this`.
 * @api public
 */
EventEmitter.prototype.removeAllListeners = function removeAllListeners(event) {
  var evt;

  if (event) {
    evt = prefix ? prefix + event : event;
    if (this._events[evt]) {
      if (--this._eventsCount === 0) this._events = new Events();
      else delete this._events[evt];
    }
  } else {
    this._events = new Events();
    this._eventsCount = 0;
  }

  return this;
};

//
// Alias methods names because people roll like that.
//
EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
EventEmitter.prototype.addListener = EventEmitter.prototype.on;

//
// This function doesn't apply anymore.
//
EventEmitter.prototype.setMaxListeners = function setMaxListeners() {
  return this;
};

//
// Expose the prefix.
//
EventEmitter.prefixed = prefix;

//
// Allow `EventEmitter` to be imported as module namespace.
//
EventEmitter.EventEmitter = EventEmitter;

//
// Expose the module.
//
if (true) {
  module.exports = EventEmitter;
}


/***/ }),
/* 4 */
/***/ (function(module, exports, __webpack_require__) {

var Skinable = __webpack_require__(7);

/**
 * The basic Button with 3 states (up, down and hover) and a label that is
 * centered on it
 *
 * @class Button
 * @extends GOWN.Skinable
 * @memberof GOWN
 * @constructor
 */
function Button(theme, skinName) {
    Skinable.call(this, theme);
    this._validStates = this._validStates || Button.stateNames;
    this.skinName = skinName || Button.SKIN_NAME;

    this.handleEvent(Button.UP);

    this.updateLabel = true; // label text changed

    this.on('touchstart', this.onDown, this);
    this.on('mousedown', this.onDown, this);

    this.on('mouseover', this.onHover, this);
    this.on('touchmove', this.onTouchMove, this);
}

Button.prototype = Object.create( Skinable.prototype );
Button.prototype.constructor = Button;
module.exports = Button;

// name of skin that will be applied
Button.SKIN_NAME = 'button';

// Identifier for the different button states
/**
 * Up state: mouse button is released or finger is removed from the screen
 *
 * @property UP
 * @static
 * @final
 * @type String
 */
Button.UP = 'up';

/**
 * Down state: mouse button is pressed or finger touches the screen
 *
 * @property DOWN
 * @static
 * @final
 * @type String
 */
Button.DOWN = 'down';

/**
 * Hover state: mouse pointer hovers over the button
 * (ignored on mobile)
 *
 * @property HOVER
 * @static
 * @final
 * @type String
 */
Button.HOVER = 'hover';

/**
 * Hover state: mouse pointer hovers over the button
 * (ignored on mobile)
 *
 * @property HOVER
 * @static
 * @final
 * @type String
 */
Button.OUT = 'out';

/**
 * names of possible states for a button
 *
 * @property stateNames
 * @static
 * @final
 * @type String
 */
Button.stateNames = [
    Button.DOWN, Button.HOVER, Button.UP
];

// triggered event name for button
Button.TRIGGERED = 'triggered';

/**
 * initiate all skins first
 * (to prevent flickering)
 *
 * @method preloadSkins
 */
Button.prototype.preloadSkins = function() {
    if (!this._validStates) {
        return;
    }
    for (var i = 0; i < this._validStates.length; i++) {
        var name = this._validStates[i];
        this.fromSkin(name, this.skinLoaded);
    }
};

/**
 * skin has been loaded (see preloadSkins) and stored into the skinCache.
 * add to container, hide and resize
 *
 * @method skinLoaded
 */
Button.prototype.skinLoaded = function(skin) {
    this.addChildAt(skin, 0);
    skin.alpha = 0.0;
    if (this.width) {
        skin.width = this.width;
    } else if (skin.minWidth) {
        this.width = skin.width = skin.minWidth;
    }
    if (this.height) {
        skin.height = this.height;
    } else if (skin.minHeight) {
        this.height = skin.height = skin.minHeight;
    }
};

Button.prototype.onDown = function() {
    this.handleEvent(Button.DOWN);
    this.on('touchend', this.onUp, this);
    this.on('mouseupoutside', this.onUp, this);
    this.on('mouseup', this.onUp, this);

    this.on('touchendoutside', this.onOut, this);
    this.on('mouseout', this.onOut, this);
};

Button.prototype.onUp = function() {
    this.handleEvent(Button.UP);
    this.off('touchend', this.onUp, this);
    this.off('mouseupoutside', this.onUp, this);
    this.off('mouseup', this.onUp, this);
};

Button.prototype.onHover = function() {
    this.handleEvent(Button.HOVER);
    this.on('touchendoutside', this.onOut, this);
    this.on('mouseout', this.onOut, this);
};

Button.prototype.onOut = function() {
    this.handleEvent(Button.OUT);
    this.off('touchendoutside', this.onOut, this);
    this.off('mouseout', this.onOut, this);
};

Button.prototype.onTouchMove = function(eventData) {
    // TODO: this still behaves strange:
    //       if you touch down a button and move your finger around the button
    //       gets deselected, even if you are on the button
    if (eventData.data.target === this) {
        this.handleEvent(Button.HOVER);
    }
};

/**
 * update width/height of the button
 *
 * @method updateDimensions
 */
Button.prototype.updateDimensions = function() {
    var width = this.worldWidth;
    var height = this.worldHeight;
    if (this.hitArea) {
        this.hitArea.width = width;
        this.hitArea.height = height;
    } else {
        this.hitArea = new PIXI.Rectangle(0, 0, width, height);
    }
    for (var i = 0; i < this._validStates.length; i++) {
        var name = this._validStates[i];
        var skin = this.skinCache[name];
        if (skin) {
            skin.width = width;
            skin.height = height;
        }
    }

    if(this.labelText) {
        var scaleY = height / this._height;
        var style = this._textStyle || this.theme.textStyle;
        style.fontSize = style.fontSize * scaleY;
        this.labelText.style = style; // trigger setter
        this.updateLabelDimensions();
    }
};

/**
 * handle one of the mouse/touch events
 *
 * @method handleEvent
 * @param type one of the valid states
 */
Button.prototype.handleEvent = function(type) {
    if (!this._enabled) {
        return;
    }
    if (type === Button.DOWN) {
        this.currentState = Button.DOWN;
        // click / touch DOWN so the button is pressed and the pointer has to
        // be over the Button
        this._pressed = true;
        this._over = true;
    } else if (type === Button.UP) {
        this._pressed = false;

        if (this._over) {
            // the user taps or clicks the button
            this.emit(Button.TRIGGERED, this);
            if (this.theme.hoverSkin) {
                this.currentState = Button.HOVER;
            }
        } else {
            // user releases the mouse / touch outside of the button boundaries
            this.currentState = Button.UP;
        }
    } else if (type === Button.HOVER) {
        this._over = true;
        if (this._pressed) {
            this.currentState = Button.DOWN;
        } else if (this.theme.hoverSkin) {
            this.currentState = Button.HOVER;
        }
    } else  { // type === rollout and default
        if (this._over) {
            this._over = false;
        }
        this.currentState = Button.UP;
    }
};

// performance increase to avoid using call.. (10x faster)
Button.prototype.redrawSkinable = Skinable.prototype.redraw;

/**
 * update before draw call (position label)
 *
 * @method redraw
 */
Button.prototype.redraw = function() {
    if (this.updateLabel) {
        this.createLabel();
    }
    this.redrawSkinable();
};

/**
 * create/update a label for this button
 *
 * @method createLabel
 */
Button.prototype.createLabel = function() {
    if(this.labelText) {
        this.labelText.text = this._label;
        this.labelText.style = this._textStyle || this.theme.textStyle.clone();
    } else {
        this.labelText = new PIXI.Text(
            this._label,
            this._textStyle || this.theme.textStyle.clone());
        this.addChild(this.labelText);
    }
    this.updateLabelDimensions();
    this.updateLabel = false;
};

/**
 * create/update the position of the label
 *
 * @method updateLabelDimensions
 */
Button.prototype.updateLabelDimensions = function () {
    if (this.labelText && this.labelText.text &&
        (this.worldWidth - this.labelText.width) >= 0 &&
        (this.worldHeight - this.labelText.height) >= 0) {
        this.labelText.x = Math.floor((this.worldWidth - this.labelText.width) / 2);
        this.labelText.y = Math.floor((this.worldHeight - this.labelText.height) / 2);
    }
};

Button.prototype.skinableSetTheme = Skinable.prototype.setTheme;

/**
 * change the theme
 *
 * @method setTheme
 * @param theme the new theme {Theme}
 */
Button.prototype.setTheme = function(theme) {
    // this theme has other font or color settings - update the label
    if (this.labelText) {
        this.updateLabel = (this.updateLabel ||
            this.labelText.font !== this.theme.labelFont ||
            this.labelText.color !== this.theme.labelColor );
    }
    this.skinableSetTheme(theme);
};


/**
 * The current state (one of _validStates)
 * TODO: move to skinable?
 *
 * @property currentState
 * @type String
 */
Object.defineProperty(Button.prototype, 'currentState',{
    get: function() {
        return this._currentState;
    },
    set: function(value) {
        if (this._currentState === value) {
            return;
        }
        if (this._validStates.indexOf(value) < 0) {
            throw new Error('Invalid state: ' + value + '.');
        }
        this._currentState = value;
        // invalidate state so the next draw call will redraw the control
        this.invalidState = true;
    }
});

/**
 * Create/Update the label of the button.
 *
 * @property label
 * @type String
 */
Object.defineProperty(Button.prototype, 'label', {
    get: function() {
        return this._label;
    },
    set: function(label) {
        if(this._label === label) {
            return;
        }
        this._label = label;
        this.updateLabel = true;
    }
});


/***/ }),
/* 5 */
/***/ (function(module, exports, __webpack_require__) {

var Skinable = __webpack_require__(7),
    InputWrapper = __webpack_require__(23);

/**
 * InputControl used for TextInput, TextArea and everything else that
 * is capable of entering text
 *
 * roughly based on PIXI.Input InputObject by Sebastian Nette,
 * see https://github.com/SebastianNette/PIXI.Input
 *
 * @class InputControl
 * @extends GOWN.Skinable
 * @memberof GOWN
 * @constructor
 */
function InputControl(theme) {
    Skinable.call(this, theme);

    this.receiveKeys = true;

    // prevent other interaction (touch/move) on this component
    this.autoPreventInteraction = false;

    /**
     * current position of the cursor in the text
     */
    this.cursorPos = 0;

    /**
     * character position of selected area in the text (start and end)
     *
     * @type {Array}
     * @private
     */
    this.selection = [0, 0];

    /**
     * character position that marks the beginning of the current selection
     */
    this.selectionStart = 0;

    this.textOffset = new PIXI.Point(5, 4);

    this.text = this.text || '';

    // create DOM Input (if we need one)
    InputWrapper.createInput();

    this.hasFocus = false;

    /**
     * indicates if the mouse button has been pressed
     * @property _mouseDown
     * @type {boolean}
     * @private
     */
    this._mouseDown = false;

    this.currentState = InputControl.UP;

    /**
     * timer used to indicate if the cursor is shown
     *
     * @property _cursorTimer
     * @type {Number}
     * @private
     */
    this._cursorTimer = 0;

    /**
     * indicates if the cursor position has changed
     *
     * @property _cursorNeedsUpdate
     * @type {Boolean}
     * @private
     */

    this._cursorNeedsUpdate = true;

    /**
     * interval for the cursor (in milliseconds)
     *
     * @property blinkInterval
     * @type {number}
     */
    this.blinkInterval = 500;

    // caret/selection sprite
    this.cursor = new PIXI.Text('|', this.cursorStyle);
    if (this.pixiText) {
        this.cursor.y = this.pixiText.y;
    }
    this.addChild(this.cursor);

    // selection background
    this.selectionBg = new PIXI.Graphics();
    this.addChildAt(this.selectionBg, 0);

    // TODO: remove events on destroy
    // setup events
    this.on('touchstart', this.onDown, this);
    this.on('mousedown', this.onDown, this);

    // this.on('keydown', this.onKeyDown, this);
    // this.on('keyup', this.onKeyUp, this);
}

InputControl.prototype = Object.create( Skinable.prototype );
InputControl.prototype.constructor = InputControl;
module.exports = InputControl;

/**
 * Up state: mouse button is released or finger is removed from the screen
 *
 * @property UP
 * @static
 * @final
 * @type String
 */
InputControl.UP = 'up';

/**
 * Down state: mouse button is pressed or finger touches the screen
 *
 * @property DOWN
 * @static
 * @final
 * @type String
 */
InputControl.DOWN = 'down';

/**
 * Hover state: mouse pointer hovers over the button
 * (ignored on mobile)
 *
 * @property HOVER
 * @static
 * @final
 * @type String
 */
InputControl.HOVER = 'hover';

/**
 * Hover state: mouse pointer hovers over the button
 * (ignored on mobile)
 *
 * @property HOVER
 * @static
 * @final
 * @type String
 */
InputControl.OUT = 'out';


/**
 * names of possible states for a button
 *
 * @property stateNames
 * @static
 * @final
 * @type String
 */
InputControl.stateNames = [
    InputControl.DOWN, InputControl.HOVER, InputControl.UP
];

/**
 * currently selected input control (used for tab index)
 *
 * @property currentInput
 * @type GOWN.InputControl
 * @static
 */
InputControl.currentInput = null;

InputControl.prototype.onInputChanged = function () {
    if (!this.hasFocus) {
        return;
    }

    var text = InputWrapper.getText();

    //overrides the current text with the user input from the InputWrapper
    if(text !== this.text) {
        this.text = text;
    }

    var sel = InputWrapper.getSelection();
    if (this.updateSelection(sel[0], sel[1])) {
        this.cursorPos = sel[0];
    }
    this.setCursorPos();
};

InputControl.prototype.moveCursorLeft = function() {
    this.cursorPos = Math.max(this.cursorPos-1, 0);
    this._cursorNeedsUpdate = true;
};

InputControl.prototype.moveCursorRight = function() {
    this.cursorPos = Math.min(this.cursorPos+1, this.text.length);
    this._cursorNeedsUpdate = true;
};

/**
 * insert char at current cursor position
 */
InputControl.prototype.insertChar = function(char) {
    if (this.maxChars > 0 && this.pixiText.text >= this.maxChars) {
        this.pixiText.text = this.pixiText.text.substring(0, this.maxChars);
        return;
    }
    this.text = [this.value.slice(0, this.cursorPos), char, this.value.slice(this.cursorPos)].join('');
    this.moveCursorRight();
    this.emit('change', this);
};

/**
 * delete selected text
 *
 */
InputControl.prototype.deleteSelection = function() {
    var start = this.selection[0];
    var end = this.selection[1];
    if (start < end) {
        this.cursorPos = start;
        return this.deleteText(start, end);
    } else if (start > end) {
        this.cursorPos = end;
        return this.deleteText(end, start);
    }
    throw new Error('can not delete text! (start & end are the same)');
};



/**
 * deletion from to multiple lines
 */
InputControl.prototype.deleteText = function(fromPos, toPos) {
    this.text = [this.text.slice(0, fromPos), this.text.slice(toPos)].join('');
    InputWrapper.setText(this.value);
    // InputWrapper.setCursorPos(this.cursorPos);
    this.emit('change', this);
    return this.text;
};

InputControl.prototype.skinableSetTheme = Skinable.prototype.setTheme;
/**
 * change the theme
 *
 * @method setTheme
 * @param theme the new theme {Theme}
 */
InputControl.prototype.setTheme = function(theme) {
    if (theme === this.theme || !theme) {
        return;
    }
    this.skinableSetTheme(theme);
    // copy text so we can force wordwrap
    this.style = theme.textStyle;
};

InputControl.prototype.setText = function(text) {
    this._displayText = text || '';
    if (!this.pixiText) {
        this.pixiText = new PIXI.Text(text, this.textStyle);
        this.pixiText.position = this.textOffset;
        this.addChild(this.pixiText);
    } else {
        this.pixiText.text = text;
    }
};

/**
 * set the text that is shown inside the input field.
 * calls onTextChange callback if text changes
 *
 * @property text
 * @type String
 */
Object.defineProperty(InputControl.prototype, 'text', {
    get: function () {
        if (this.pixiText) {
            return this.pixiText.text;
        }
        return this._origText;
    },
    set: function (text) {
        text += ''; // add '' to assure text is parsed as string
        if (this._origText === text) {
            // return if text has not changed
            return;
        }
        this._origText = text;
        this.setText(text);

        // reposition cursor
        this._cursorNeedsUpdate = true;
    }
});

/**
 * The maximum number of characters that may be entered. If 0,
 * any number of characters may be entered.
 * (same as maxLength for DOM inputs)
 *
 * @default 0
 * @property maxChars
 * @type String
 */
Object.defineProperty(InputControl.prototype, 'maxChars', {
    get: function () {
        return this._maxChars;
    },
    set: function (value) {
        if (this._maxChars === value) {
            return;
        }
        if (this.pixiText.text > value) {
            this.pixiText.text = this.pixiText.text.substring(0, value);
            if (this.cursorPos > value) {
                this.cursorPos = value;
                this._cursorNeedsUpdate = true;
            }
            this.updateSelection(
                Math.max(this.selection[0], value),
                Math.max(this.selection[1], value)
            );
        }
        this._maxChars = value;

    }
});

Object.defineProperty(InputControl.prototype, 'value', {
    get: function() {
        return this._origText;
    }
});

/**
 * set selected text
 *
 * @method updateSelection
 * @param start start position in the text
 * @param end end position in the text
 * @returns {boolean}
 */
InputControl.prototype.updateSelection = function (start, end) {
    if (this.selection[0] !== start || this.selection[1] !== end) {
        this.selection[0] = start;
        this.selection[1] = end;
        this._selectionNeedsUpdate = true;
        InputWrapper.setSelection(this.selection[0], this.selection[1]);
        return true;
    }
    return false;
};

/**
 * get text width
 *
 * @method textWidth
 * @param text
 * @returns {*}
 */
InputControl.prototype.textWidth = function(text) {
    // TODO: support BitmapText for PIXI v3+
    var ctx = this.pixiText.context;
    return ctx.measureText(text || '').width;
};

/**
 * focus on this input and set it as current
 *
 * @method focus
 */
InputControl.prototype.focus = function () {
    // is already current input
    if (GOWN.InputControl.currentInput === this) {
        return;
    }

    // drop focus
    if (GOWN.InputControl.currentInput) {
        GOWN.InputControl.currentInput.blur();
    }

    // set focus
    GOWN.InputControl.currentInput = this;
    this.hasFocus = true;

    // check custom focus event
    this.onfocus();

    this.emit('focusIn', this);

    InputWrapper.focus();

    /*
     //TODO: disable/ is read only
     if(this.readonly) {
        return;
     }
     */
};

InputControl.prototype.onMouseUpOutside = function() {
    if(this.hasFocus && !this._mouseDown)
    {
        this.blur();
    }
    this._mouseDown = false;
};

/**
 * callback to execute code on focus
 * @method onFocus
 */
InputControl.prototype.onfocus = function () {
};

/**
 * blur the text input (remove focus)
 *
 * @method blur
 */
InputControl.prototype.blur = function() {
    if (GOWN.InputControl.currentInput === this) {
        GOWN.InputControl.currentInput = null;
        this.hasFocus = false;

        // blur hidden input
        InputWrapper.blur();
        this.onblur();
    }
};

/**
 * position cursor on the text
 */
InputControl.prototype.setCursorPos = function () {
    this.textToPixelPos(this.cursorPos, this.cursor.position);
    this.cursor.position.x += this.pixiText.x;
    this.cursor.position.y += this.pixiText.y;
};

/**
 * height of the line in pixel
 * (assume that every character of pixi text has the same line height)
 */
InputControl.prototype.lineHeight = function() {
    var style = this.pixiText._style;
    var lineHeight = style.lineHeight || style.fontSize + style.strokeThickness;
    return lineHeight;
};

/**
 * draw the cursor
 *
 * @method drawCursor
 */
InputControl.prototype.drawCursor = function () {
    // TODO: use Tween instead!
    if (this.hasFocus || this._mouseDown) {
        var time = Date.now();

        // blink interval for cursor
        if ((time - this._cursorTimer) >= this.blinkInterval) {
            this._cursorTimer = time;
            this.cursor.visible = !this.cursor.visible;
        }

        // update cursor position
        if (this.cursor.visible && this._cursorNeedsUpdate) {
            this.setCursorPos();
            this._cursorNeedsUpdate = false;
        }
    } else {
        this.cursor.visible = false;
    }
};

InputControl.prototype.onMove = function (e) {
    if (this.autoPreventInteraction) {
        e.stopPropagation();
    }

    var mouse = e.data.getLocalPosition(this.pixiText);
    if (!this.hasFocus || !this._mouseDown) { // || !this.containsPoint(mouse)) {
        return false;
    }

    var curPos = this.pixelToTextPos(mouse),
        start = this.selectionStart,
        end = curPos;

    if (this.updateSelection(start, end)) {
        this.cursorPos = curPos;
        this._cursorNeedsUpdate = true;
    }
    return true;
};

InputControl.prototype.onDown = function (e) {
    if (this.autoPreventInteraction) {
        e.stopPropagation();
    }

    var mouse = e.data.getLocalPosition(this.pixiText);
    var originalEvent = e.data.originalEvent;
    if (originalEvent.which === 2 || originalEvent.which === 3) {
        originalEvent.preventDefault();
        return false;
    }

    // focus input
    this.focus();

    this._mouseDown = true;

    // start the selection drag if inside the input
    this.selectionStart = this.pixelToTextPos(mouse);
    this.updateSelection(this.selectionStart, this.selectionStart);
    this.cursorPos = this.selectionStart;
    this._cursorNeedsUpdate = true;

    this.on('touchend', this.onUp, this);
    this.on('mouseupoutside', this.onUp, this);
    this.on('mouseup', this.onUp, this);

    this.on('mousemove', this.onMove, this);
    this.on('touchmove', this.onMove, this);

    // update the hidden input text and cursor position
    InputWrapper.setText(this.value);
    InputWrapper.setCursorPos(this.cursorPos);

    return true;
};

InputControl.prototype.onUp = function (e) {
    if (this.autoPreventInteraction) {
        e.stopPropagation();
    }

    var originalEvent = e.data.originalEvent;
    if (originalEvent.which === 2 || originalEvent.which === 3) {
        originalEvent.preventDefault();
        return false;
    }

    this.selectionStart = -1;
    this._mouseDown = false;

    this.off('touchend', this.onUp, this);
    this.off('mouseupoutside', this.onUp, this);
    this.off('mouseup', this.onUp, this);

    this.off('mousemove', this.onMove, this);
    this.off('touchmove', this.onMove, this);

    return true;
};

/**
 * from position in the text to pixel position
 * (for cursor/selection positioning)
 *
 * @method textToPixelPos
 * @param textPos current character position in the text
 * @returns {Point} pixel position
 */
InputControl.prototype.textToPixelPos = function(textPos, position) {
    var lines = this.getLines();
    var x = 0;
    for (var y = 0; y < lines.length; y++) {
        var lineLength = lines[y].length;
        if (lineLength < textPos) {
            textPos -= lineLength + 1;
        } else {
            var text = lines[y];
            x = this.textWidth(text.substring(0, textPos));
            break;
        }
    }

    if (!position) {
        position = new PIXI.Point(x, y * this.lineHeight());
    } else {
        position.x = x;
        position.y = y * this.lineHeight();
    }
    return position;
};

/**
 * from pixel position on the text to character position inside the text
 * (used when clicked on the text)
 *
 * @method pixelToTextPos
 * @param mousePos position of the mouse on the PIXI Text
 * @returns {Number} position in the text
 */
InputControl.prototype.pixelToTextPos = function(pixelPos) {
    var textPos = 0;
    var lines = this.getLines();
    // calculate current line we are in
    var currentLine = Math.min(
        Math.max(
            parseInt(pixelPos.y / this.lineHeight()),
            0),
        lines.length - 1);
    // sum all characters of previous lines
    for (var i = 0; i < currentLine; i++) {
        textPos += lines[i].length + 1;
    }

    var displayText = lines[currentLine];
    var totalWidth = 0;
    if (pixelPos.x < this.textWidth(displayText)) {
        // loop through each character to identify the position
        for (i = 0; i < displayText.length; i++) {
            totalWidth += this.textWidth(displayText[i]);
            if (totalWidth >= pixelPos.x) {
                textPos += i;
                break;
            }
        }
    } else {
        textPos += displayText.length;
    }
    return textPos;
};

/**
 * callback that will be executed once the text input is blurred
 *
 * @method onblur
 */
InputControl.prototype.onblur = function() {
    this.updateSelection(0, 0);
    this.emit('focusOut', this);
};

// performance increase to avoid using call.. (10x faster)
InputControl.prototype.redrawSkinable = Skinable.prototype.redraw;
InputControl.prototype.redraw = function () {
    if (this.drawCursor) {
        this.drawCursor();
    }
    if (this._selectionNeedsUpdate) {
        this.updateSelectionBg();
    }
    this.redrawSkinable();
};


/**
 * determine if the input has the focus
 *
 * @property hasFocus
 * @type Boolean
 */
Object.defineProperty(InputControl.prototype, 'hasFocus', {
    get: function() {
        return this._hasFocus;
    },
    set: function(focus) {
        this._hasFocus = focus;
    }
});

/**
 * set text style (size, font etc.) for text and cursor
 */
Object.defineProperty(InputControl.prototype, 'style', {
    get: function() {
        return this.textStyle;
    },
    set: function(style) {
        this.cursorStyle = style;
        if (this.cursor) {
            this.cursor.style = style;
        }
        this.textStyle = style;
        if (this.pixiText) {
            this.pixiText.style = style;
            this._cursorNeedsUpdate = true;
        }
        this._cursorNeedsUpdate = true;
    }
});

/**
 * The current state (one of _validStates)
 * TODO: move to skinable?
 *
 * @property currentState
 * @type String
 */
Object.defineProperty(InputControl.prototype, 'currentState',{
    get: function() {
        return this._currentState;
    },
    set: function(value) {
        if (this._currentState === value) {
            return;
        }
        if (this._validStates.indexOf(value) < 0) {
            throw new Error('Invalid state: ' + value + '.');
        }
        this._currentState = value;
        // invalidate state so the next draw call will redraw the control
        this.invalidState = true;
    }
});


/***/ }),
/* 6 */
/***/ (function(module, exports, __webpack_require__) {

var Skinable = __webpack_require__(7),
    ScrollThumb = __webpack_require__(17),
    SliderData = __webpack_require__(25);

/**
 * a scrollabe control provides a thumb that can be be moved along a fixed track.
 * This is the common ground for ScrollBar and Slider
 *
 * @class Scrollable
 * @extends GOWN.Scrollable
 * @memberof GOWN
 * @constructor
 */
// TODO: remove setting value (value manipulation is for Slider only)
function Scrollable(theme) {
    this.mode = this.mode || Scrollable.DESKTOP_MODE;

    Skinable.call(this, theme);

    this.direction = this.direction || Scrollable.HORIZONTAL;

    this.invalidTrack = true;
    this._inverse = false;
    this._start = null;
    this._minimum = this._minimum || 0;
    this._maximum = this._maximum || 100;
    this.step = this.step || 1; //TODO: implement me!
    this.page = this.page || 10; //TODO: implement me!
    this._value = this.minimum;

    // # of pixel you scroll at a time (if the event delta is 1 / -1)
    this.scrolldelta = 10;

    this.on('touchstart', this.handleDown, this);
    this.on('mousedown', this.handleDown, this);

    this.on('touchend', this.handleUp, this);
    this.on('touchendoutside', this.handleUp, this);
    this.on('mouseupoutside', this.handleUp, this);
    this.on('mouseup', this.handleUp, this);

    this.thumbFactoryInvalid = true;
}

Scrollable.prototype = Object.create( Skinable.prototype );
Scrollable.prototype.constructor = Scrollable;
module.exports = Scrollable;


/**
 * in desktop mode mouse wheel support is added (default)
 *
 * @property DESKTOP_MODE
 * @static
 */
Scrollable.DESKTOP_MODE = 'desktop';

/**
 * in mobile mode mouse wheel support is disabled
 *
 * @property MOBILE_MODE
 * @static
 */
Scrollable.MOBILE_MODE = 'mobile';

/**
 * show horizontal scrollbar/slider
 *
 * @property HORIZONTAL
 * @static
 */
Scrollable.HORIZONTAL = 'horizontal';

/**
 * show vertical scrollbar/slider
 *
 * @property VERTICAL
 * @static
 */
Scrollable.VERTICAL = 'vertical';

Scrollable.prototype.createThumb = function() {
    this._thumbFactory = this._thumbFactory || this.defaultThumbFactory;
    this.thumb = this._thumbFactory();
    this.addChild(this.thumb);
    this.positionThumb(this.value);
};

Scrollable.prototype.defaultThumbFactory = function() {
    return new ScrollThumb(this, this.theme);
};

Scrollable.prototype.scrollToPosition = function() {
};

/**
 * handle mouse down/touch start
 * move scroll thumb clicking somewhere on the scroll bar (outside the thumb)
 *
 * @method handleDown
 * @param mouseData mousedata provided by pixi
 */
Scrollable.prototype.handleDown = function(mouseData) {
    var local = mouseData.data.getLocalPosition(this);
    var center = {
        x: local.x - this.thumb.width / 2,
        y: local.y - this.thumb.height / 2
    };
    if (mouseData.target === this &&
        this.moveThumb(center.x, center.y)) {
        this._start = [local.x, local.y];
        this.thumbMoved(center.x, center.y);
    }
};

/**
 * @private
 */
Scrollable.prototype.decrement = function() {
  this.value -= this._step;
};

/**
 * @private
 */
Scrollable.prototype.increment = function() {
  this.value += this._step;
};

/**
 * handle mouse up/touch end
 *
 * @method handleUp
 */
Scrollable.prototype.handleUp = function() {
    this._start = null;
};

/**
 * handle mouse move: move thumb
 *
 * @method handleMove
 * @param mouseData mousedata provided by pixi
 */
Scrollable.prototype.handleMove = function(mouseData) {
    if (this._start) {
        var local = mouseData.data.getLocalPosition(this);
        var x = this.thumb.x + local.x - this._start[0];
        var y = this.thumb.y + local.y - this._start[1];
        if (this.moveThumb(x, y)) {
            // do not override localX/localY in start
            // if we do not move the thumb
            this.thumbMoved(x, y);
            this._start[0] = local.x;
            this._start[1] = local.y;
        }
    }
};

/**
 * handle mouse wheel: move thumb on track
 *
 * @method handleWheel
 * @param event mousewheel event from browser
 */
Scrollable.prototype.handleWheel = function (event) {
    var x = this.thumb.x - event.delta * this.scrolldelta;
    var y = this.thumb.y - event.delta * this.scrolldelta;
    if (this.moveThumb(x, y)) {
        this.thumbMoved(x, y);
    }
};

/**
 * thumb has new x/y position
 *
 * @method thumbMoved
 * @param x x-position that has been scrolled to (ignored when vertical)
 * @param y y-position that has been scrolled to (ignored when horizontal)
 */

Scrollable.prototype.thumbMoved = function(x, y) {
    var pos = this.direction === Scrollable.HORIZONTAL ? x : y;
    this.value = this.pixelToValue(pos);
};

/**
 * show the progress skin from the start/end of the scroll track to the current
 * position of the thumb.
 *
 * @method _updateProgressSkin
 * @private
 */
Scrollable.prototype._updateProgressSkin = function() {
    if (!this.progressSkin) {
        return;
    }
    if(this.direction === Scrollable.HORIZONTAL) {
        var progressPosX = this.thumb.x + this.thumb.width / 2;
        if (this.inverse) {
            this.progressSkin.x = progressPosX;
            this.progressSkin.width = this.width - progressPosX;
            this.progressSkin.height = this.skin.height;
        } else {
            this.progressSkin.x = 0;
            this.progressSkin.width = progressPosX;
            this.progressSkin.height = this.skin.height;
        }
        // 2 px is the default in the Aeon-Theme.
        // TODO: make this theme configurable?!
        this.progressSkin.y = 2;
        this.progressSkin.height -= this.progressSkin.y*2;
    } else {
        var progressPosY = this.thumb.y + this.thumb.height / 2;
        if (this.inverse) {
            this.progressSkin.y = progressPosY;
            this.progressSkin.height = this.height - progressPosY;
            this.progressSkin.width = this.skin.width;
        } else {
            this.progressSkin.y = 0;
            this.progressSkin.height =progressPosY;
            this.progressSkin.width = this.skin.width;
        }
    }
};

/**
 * returns the max. width in pixel
 * (normally this.width - thumb width)
 *
 * @method maxWidth
 * @returns {Number}
 */
Scrollable.prototype.maxWidth = function() {
    return this.width - this.thumb.width;
};

/**
 * returns the max. height in pixel
 * (normally this.height - thumb height)
 *
 * @method maxHeight
 * @returns {Number}
 */
Scrollable.prototype.maxHeight = function() {
    return this.height - this.thumb.height;
};

/**
 * move the thumb on the scroll bar within its bounds
 *
 * @param x new calculated x position of the thumb
 * @param y new calculated y position of the thumb
 * @returns {boolean} returns true if the position of the thumb has been
 * moved
 * @method moveThumb
 */
Scrollable.prototype.moveThumb = function(x, y) {
    if (this.thumb.move(x, y)) {
        this._updateProgressSkin();
        return true;
    }
    return false;
};

/**
 * show scroll track
 *
 * @method showTrack
 * @param skin
 */
Scrollable.prototype.showTrack = function(skin) {
    if (this.skin !== skin) {
        if(this.skin) {
            this.removeChild(this.skin);
        }

        this.addChildAt(skin, 0);
        this.skin = skin;
        if (this.progressSkin) {
            this._updateProgressSkin();
        }
    }
};

/**
 * show progress on track (from the start/end of the track to the
 * current position of the thumb)
 *
 * @method showProgress
 * @param skin
 */
Scrollable.prototype.showProgress = function(skin) {
    if (this.progressSkin !== skin) {
        if(this.progressSkin) {
            this.removeChild(this.progressSkin);
        }
        skin.width = skin.height = 0;
        this.addChildAt(skin, 0);
        this.progressSkin = skin;
        if (this.skin) {
            this._updateProgressSkin();
        }
    }
};

/**
 * redraw track and progressbar
 *
 * @method redraw
 */
Scrollable.prototype.redraw = function() {
    if (this.thumbFactoryInvalid) {
        this.createThumb();
        this.thumbFactoryInvalid = false;
    }
    if (this.invalidTrack) {
        this.fromSkin(this.direction+'_progress', this.showProgress);
        this.fromSkin(this.direction+'_track', this.showTrack);
        if (this.skin) {
            if (this.direction === Scrollable.HORIZONTAL) {
                this.skin.width = this.width;
            } else {
                this.skin.height = this.height;
            }
            this.invalidTrack = false;
        }
    }
};


/**
 * calculate value of slider based on current pixel position of thumb
 *
 * @param position
 * @method pixelToValue
 * @returns Number value between minimum and maximum
 */
Scrollable.prototype.pixelToValue = function(position) {
    var max = 0;
    if (this.direction === Scrollable.HORIZONTAL) {
        max = this.maxWidth();
    } else {
        max = this.maxHeight();
    }
    if (this._inverse) {
        position = max - position;
    }
    return position / max * (this.maximum - this.minimum) + this.minimum;
};

/**
 * calculate current pixel position of thumb based on given value
 *
 * @param value
 * @method valueToPixel
 * @returns Number position of the scroll thumb in pixel
 */
Scrollable.prototype.valueToPixel = function(value) {
    var max = 0;
    if (this.direction === Scrollable.HORIZONTAL) {
        max = this.maxWidth();
    } else {
        max = this.maxHeight();
    }
    var position = (value - this.minimum) / (this.maximum - this.minimum) * max;
    if (this._inverse) {
        position = max - position;
    }
    return position;
};

/**
 * position thumb to given value
 *
 * @param value
 * @method positionThumb
 * @returns Number position of the scroll thumb in pixel
 */
Scrollable.prototype.positionThumb = function(value) {
    if (this.thumb) {
        var pos = this.valueToPixel(value);
        if (this.direction === Scrollable.HORIZONTAL) {
            this.moveThumb(pos, 0);
        } else {
            this.moveThumb(0, pos);
        }
    }
};

/**
 * The width of the Scrollable, setting this will redraw the track and thumb.

 *
 * @property width
 * @type Number
 */
Object.defineProperty(Scrollable.prototype, 'width', {
    get: function() {
        return this._width;
    },
    set: function(width) {
        this._width = width;
        this.invalidTrack = true;
        if (this.thumb) {
            this.thumb.invalidTrack = true;
        }
    }
});

/**
 * Inverse the progress bar
 *
 * @property inverse
 * @type Boolean
 */
Object.defineProperty(Scrollable.prototype, 'inverse', {
    get: function() {
        return this._inverse;
    },
    set: function(inverse) {
        if (inverse !== this._inverse) {
            this._inverse = inverse;

            if (this.direction === Scrollable.HORIZONTAL) {
                this.moveThumb(this.width - this.thumb.x, 0);
            } else {
                this.moveThumb(0, this.height - this.thumb.y);
            }

            this.invalidTrack = true;
            if (this.thumb) {
                this.thumb.invalidTrack = true;
            }
        }
    }
});

/**
 * The height of the Scrollable, setting this will redraw the track and thumb.
 *
 * @property height
 * @type Number
 */
Object.defineProperty(Scrollable.prototype, 'height', {
    get: function() {
        return this._height;
    },
    set: function(height) {
        this._height = height;
        this.invalidTrack = true;
        if (this.thumb) {
            this.thumb.invalidTrack = true;
        }
    }
});

/**
 * set value (between minimum and maximum)
 *
 * @property value
 * @type Number
 * @default 0
 */
Object.defineProperty(Scrollable.prototype, 'value', {
    get: function() {
        return this._value;
    },
    set: function(value) {
        if (isNaN(value)) {
            return;
        }
        value = Math.min(value, this.maximum);
        value = Math.max(value, this.minimum);
        if (this._value === value) {
            return;
        }

        // inform system that value has been changed
        var sliderData = new SliderData();
        sliderData.value = value;
        sliderData.target = this;
        if (this.change) {
            this.change(sliderData);
        }
        this.emit('change', sliderData, this);

        // move thumb
        this.positionThumb(value);

        this._value = value;
    }
});

/**
 * set minimum and update value if necessary
 *
 * @property minimum
 * @type Number
 * @default 0
 */
Object.defineProperty(Scrollable.prototype, 'minimum', {
    get: function() {
        return this._minimum;
    },
    set: function(minimum) {
        if(!isNaN(minimum) && this.minimum !== minimum && minimum < this.maximum) {
            this._minimum = minimum;
        }
        if (this._value < this.minimum) {
            this.value = this._value;
        }
    }
});

/**
 * set maximum and update value if necessary
 *
 * @property maximum
 * @type Number
 * @default 100
 */
Object.defineProperty(Scrollable.prototype, 'maximum', {
    get: function() {
        return this._maximum;
    },
    set: function(maximum) {
        if(!isNaN(maximum) && this.maximum !== maximum && maximum > this.minimum) {
            this._maximum = maximum;
        }
        if (this._value > this.maximum) {
            this.value = maximum;
        }
    }
});


/***/ }),
/* 7 */
/***/ (function(module, exports, __webpack_require__) {

var Control = __webpack_require__(2);

/**
 * Control with a managed skin
 * (e.g. a button that has different skins for up/hover/down states)
 *
 * @class Skinable
 * @extends GOWN.Control
 * @memberof GOWN
 * @constructor
 */
function Skinable(theme) {
    Control.call(this);
    this.skinCache = {};
    this.setTheme(theme || GOWN.theme);

    if (this.theme === undefined) {
        throw new Error('you need to define a theme first');
    }

    // invalidate state so the control will be redrawn next time
    this.invalidState = true; // draw for the first time
    // overwrite skin values before next draw call.
    this.invalidSkinData = true;

    // will destroy the skin cache when the skinable gets destroyed
    this.allowDestroyCache = true;

    // default skin fallback state is 'up' (works for buttons)
    this.skinFallback = 'up';
}

Skinable.prototype = Object.create( Control.prototype );
Skinable.prototype.constructor = Skinable;
module.exports = Skinable;

Skinable.prototype.controlSetTheme = Control.prototype.setTheme;
/**
 * change the theme
 *
 * @method setTheme
 * @param theme the new theme {Theme}
 */
Skinable.prototype.setTheme = function(theme) {
    if (theme === this.theme || !theme) {
        return;
    }

    this.controlSetTheme(theme);
    this.preloadSkins();
    // force states to redraw
    this.invalidState = true;
};

/**
 * overwrite data from theme for this specific component.
 * (usable if you want to change e.g. background color based on selected items)
 */
Skinable.prototype.updateTheme = function(data) {
    this.skinData = data;
    this.invalidSkinData = true;
};

/**
 * remove old skin and add new one
 *
 * @method changeSkin
 * @param skin {DisplayObject}
 */
Skinable.prototype.changeSkin = function(skin) {
    if (this._currentSkin !== skin) {
        this._lastSkin = this._currentSkin;
        this.addChildAt(skin, 0);
        skin.alpha = 1.0;
        this._currentSkin = skin;

    }
    this.invalidState = false;
};

/**
 * initiate all skins first
 *
 * @method preloadSkins
 */
Skinable.prototype.preloadSkins = function() {
};

/**
 * get image from skin (will execute a callback with the loaded skin
 * when it is loaded or call it directly when it already is loaded)
 *
 * @method fromSkin
 * @param name name of the state
 * @param callback callback that is executed if the skin is loaded
 */
Skinable.prototype.fromSkin = function(name, callback) {
    var skin;
    if (this.skinCache[name]) {
        skin = this.skinCache[name];
    } else {
        skin = this.theme.getSkin(this.skinName, name);
        this.skinCache[name] = skin;
    }
    if (skin) {
        callback.call(this, skin);
    } else if (this.skinFallback && this.skinFallback !== name) {
        skin = this.fromSkin(this.skinFallback, callback);
    }
    return skin;
};

/**
 * empty skin cache and load skins again
 */
Skinable.prototype.reloadSkin = function() {
    for (var name in this.skinCache) {
        var skin = this.skinCache[name];
        if (skin && skin.destroy && this.allowDestroyCache) {
            skin.destroy();
        }
    }
    for (name in this.skinCache) {
        delete this.skinCache[name];
    }
    this.skinCache = {};
    if (this.preloadSkins) {
        this.preloadSkins();
    }
    this.invalidState = true;
};

/**
 * change the skin name
 * You normally set the skin name as constant in your control, but if you
 * want you can set another skin name to change skins for single components
 * at runtime.
 *
 * @property skinName
 * @type String
 */
Object.defineProperty(Skinable.prototype, 'skinName', {
    get: function() {
        return this._skinName;
    },
    set: function(value) {
        if ( this._skinName === value ) {
            return;
        }
        this._skinName = value;
        this.reloadSkin();
        this.invalidState = true;
    }
});

/**
 * fallback skin if other skin does not exist (e.g. if a mobile theme
 * that does not provide a "hover" state is used on a desktop system)
 * (normally the default "up"-state skin)
 *
 * @property skinFallback
 * @type String
 */
Object.defineProperty(Skinable.prototype, 'skinFallback', {
    get: function() {
        return this._skinFallback;
    },
    set: function(value) {
        this._skinFallback = value;
    }
});

Skinable.prototype.containerDestroy = PIXI.Container.prototype.destroy;
Skinable.prototype.destroy = function() {
    for (var name in this.skinCache) {
        var skin = this.skinCache[name];
        if (skin && skin.destroy && this.allowDestroyCache) {
            skin.destroy();
        }
    }
    this._currentSkin = null;
    this.containerDestroy();
};


/***/ }),
/* 8 */
/***/ (function(module, exports) {

/**
 * Rounds a number to a certain level of precision. Useful for limiting the number of
 * decimal places on a fractional number.
 *
 * @param		number		the input number to round.
 * @param		precision	the number of decimal digits to keep
 * @return		the rounded number, or the original input if no rounding is needed
 *
 * @see Math#round
 */
module.exports = function(number, precision) {
    precision = precision || 0;
    var decimalPlaces = Math.pow(10, precision);
	return Math.round(decimalPlaces * number) / decimalPlaces;
};


/***/ }),
/* 9 */
/***/ (function(module, exports, __webpack_require__) {

var Control = __webpack_require__(2),
    Tween = __webpack_require__(26),
    Scrollable = __webpack_require__(6),
    ScrollBar = __webpack_require__(16);
// LayoutAlignment = require('../../external/pixi-layout/src/layout/LayoutAlignment');

/**
 * Allows horizontal and vertical scrolling of a view port.
 * Not meant to be used as a standalone container or component.
 * Generally meant to be the super class of another component that needs to
 * support scrolling.
 * To put components in a generic scrollable container (with optional layout),
 * see ScrollContainer. To scroll long passages of text, see ScrollText.
 *
 * @class Scroller
 * @extends GOWN.Control
 * @memberof GOWN
 * @constructor
 */
function Scroller(theme) {
    Control.call(this);
    this.setTheme(theme);
    this.interactive = true;

    /**
     * use mask to clip content
     */
    this._clipContent = true;

    /**
     * offsets for the mask of the viewport
     * (see this._viewport.mask)
     */
    this._viewPortOffset = {left: 0, right: 0, top: 0, bottom: 0};

    /**
     * scroll policy for vertical and horizontal ScrollBar
     * (translates to x/y position of the viewport and scroll positions)
     */
    this._verticalScrollPolicy = Scroller.SCROLL_POLICY_AUTO;
    this._horizontalScrollPolicy = Scroller.SCROLL_POLICY_AUTO;

    // min/max horizontal and
    this._scrollBounds = new PIXI.Rectangle(0, 0, Infinity, Infinity);

    /**
     * the default interaction mode is drag-and-drop OR use the scrollbars
     */
    this._interactionMode = Scroller.INTERACTION_TOUCH_AND_SCROLL_BARS;

    /**
     * start touch/mouse position
     * (changed on touchstart/mousedown)
     */
    this._startTouch = new PIXI.Point(0, 0);

    /**
     * calculated horizontal and vertical scroll positions
     */
    this._scrollPosition = new PIXI.Point(0, 0);

    /**
     * scroll positions at the start of an interaction
     * (changed on touchstart/mousedown)
     */
    this._startScrollPosition = new PIXI.Point(0, 0);

    // mouse/ouch has to be moved at least this many pixel to be a valid drag.
    this.minimumDragDistance = 3;

    /**
     * add events
     */
    this.refreshInteractionModeEvents();

    /**
     * scrollInvalid will force viewport to set its x/y position
     * according to horizontal/vertical Scroll Position next redraw
     */
    this.scrollInvalid = false;

    this.scrollBarInvalid = false;

    this.mask = undefined;
    this.enabled = true;
    this.horizontalScrollBarStyleName = Scroller.DEFAULT_CHILD_STYLE_NAME_HORIZONTAL_SCROLL_BAR;
    this.verticalScrollBarStyleName = Scroller.DEFAULT_CHILD_STYLE_NAME_VERTICAL_SCROLL_BAR;
    this._hasHorizontalScrollBar = false;
    this._hasVerticalScrollBar = false;
    this._touchPointID = -1;
    this._velocity = {x: 0, y: 0};
    this._previousVelocity = {x: [], y: []};
    this._pendingVelocityChange = false;
    this._hasViewPortBoundsChanged = false;
    this._isDraggingHorizontally = false;
    this._isDraggingVertically = false;
    this._measureViewPort = true;
    this._snapToPages = false;
    this._snapOnComplete = false;
    this._horizontalScrollBarFactory = this._verticalScrollBarFactory = this.defaultScrollBarFactory;
    this._horizontalScrollPosition = 0;
    this._minHorizontalScrollPosition = 0;
    this._maxHorizontalScrollPosition = 0;
    this._horizontalPageIndex = 0;
    this._minHorizontalPageIndex = 0;
    this._maxHorizontalPageIndex = 0;
    this.actualVerticalScrollStep = 1;
    this.explicitVerticalScrollStep = NaN;
    this._verticalMouseWheelScrollStep = NaN;
    this._verticalScrollPosition = 0;
    this._minVerticalScrollPosition = 0;
    this._maxVerticalScrollPosition = 0;
    this._verticalPageIndex = 0;
    this._minVerticalPageIndex = 0;
    this._maxVerticalPageIndex = 0;
    this.actualPageWidth = 0;
    this.explicitPageWidth = NaN;
    this.actualPageHeight = 0;
    this.explicitPageHeight = NaN;
    this._minimumPageThrowVelocity = 5;
    this._paddingTop = 0;
    this._elasticSnapDuration = 0.5;
    this._horizontalScrollBarIsScrolling = false;
    this._verticalScrollBarIsScrolling = false;
    this._isScrolling = false;
    this._isScrollingStopped = false;
    this.pendingHorizontalScrollPosition = NaN;
    this.pendingVerticalScrollPosition = NaN;
    this.hasPendingHorizontalPageIndex = false;
    this.hasPendingVerticalPageIndex = false;
    this.isScrollBarRevealPending = false;
    this._revealScrollBarsDuration = 1.0;
    this._isTopPullActive = false;
    this._topPullView = null;
    this._isRightPullActive = false;
    this._rightPullView = null;
    this._isBottomPullActive = false;
    this._bottomPullView = null;
    this._isLeftPullActive = false;
    this._leftPullView = null;
    this._hasElasticEdges = true;
    this._pageThrowDuration = 0.5;
    this._mouseWheelScrollDuration = 0.35;
    this._elasticity = 0.33;
    this._throwElasticity = 0.05;

    this.scrolldelta = 10;
}

Scroller.prototype = Object.create(Control.prototype);
Scroller.prototype.constructor = Scroller;
module.exports = Scroller;

/**
 * The scroller may scroll if the view port is larger than the
 * scroller's bounds. Only than the scroll bar will be visible.
 */
Scroller.SCROLL_POLICY_AUTO = 'auto';

/**
 * The scroller will always scroll, the scroll bar will always be visible.
 */
Scroller.SCROLL_POLICY_ON = 'on';

/**
 * The scroller does not scroll at all, the scroll bar will never be visible.
 */
Scroller.SCROLL_POLICY_OFF = 'off';

/**
 * The user may touch anywhere on the scroller and drag to scroll. The
 * scroll bars will be visual indicator of position, but they will not
 * be interactive.
 */
Scroller.INTERACTION_TOUCH = 'touch';

/**
 * Allow touch and use the Scrollbars
 */
Scroller.INTERACTION_TOUCH_AND_SCROLL_BARS = 'touchAndScrollBars';

/**
 * The user may only interact with the scroll bars to scroll.
 */
Scroller.INTERACTION_MOUSE = Scroller.INTERACTION_SCROLL_BARS = 'scrollBars';

Scroller.HELPER_POINT = new PIXI.Point(0, 0);
Scroller.INVALIDATION_FLAG_SCROLL_BAR_RENDERER = 'scrollBarRenderer';
Scroller.INVALIDATION_FLAG_PENDING_SCROLL = 'pendingScroll';
Scroller.INVALIDATION_FLAG_PENDING_REVEAL_SCROLL_BARS = 'pendingRevealScrollBars';
Scroller.SCROLL_BAR_DISPLAY_MODE_FLOAT = 'float';
Scroller.SCROLL_BAR_DISPLAY_MODE_FIXED = 'fixed';
Scroller.SCROLL_BAR_DISPLAY_MODE_FIXED_FLOAT = 'fixedFloat';
Scroller.SCROLL_BAR_DISPLAY_MODE_NONE = 'none';
Scroller.VERTICAL_SCROLL_BAR_POSITION_RIGHT = 'right';
Scroller.VERTICAL_SCROLL_BAR_POSITION_LEFT = 'left';
Scroller.INTERACTION_MODE_TOUCH = 'touch';
Scroller.INTERACTION_MODE_MOUSE = 'mouse';
Scroller.INTERACTION_MODE_TOUCH_AND_SCROLL_BARS = 'touchAndScrollBars';
Scroller.MOUSE_WHEEL_SCROLL_DIRECTION_VERTICAL = 'vertical';
Scroller.MOUSE_WHEEL_SCROLL_DIRECTION_HORIZONTAL = 'horizontal';
Scroller.INVALIDATION_FLAG_CLIPPING = 'clipping';
Scroller.MINIMUM_VELOCITY = 0.02;
Scroller.CURRENT_VELOCITY_WEIGHT = 2.33;
Scroller.VELOCITY_WEIGHTS = [1, 1.33, 1.66, 2];
Scroller.MAXIMUM_SAVED_VELOCITY_COUNT = 4;
Scroller.DECELERATION_RATE_NORMAL = 0.998;
Scroller.DECELERATION_RATE_FAST = 0.99;
// Scroller.DEFAULT_CHILD_STYLE_NAME_HORIZONTAL_SCROLL_BAR = 'scroller-horizontal-scroll-bar';
// Scroller.DEFAULT_CHILD_STYLE_NAME_VERTICAL_SCROLL_BAR = 'scroller-vertical-scroll-bar';
Scroller.FUZZY_PAGE_SIZE_PADDING = 0.000001;
Scroller.PAGE_INDEX_EPSILON = 0.01;

/**
 * change horizontal scroll position.
 * (will update x position of viewport next redraw)
 */
Object.defineProperty(Scroller.prototype, 'horizontalScrollPosition', {
    get: function () {
        return this._scrollPosition.x;
    },
    set: function (value) {
        if (this._scrollPosition.x === value) {
            return;
        }
        this._scrollPosition.x = value;
        this.scrollInvalid = true;
    }
});

/**
 * change vertical scroll position.
 * (will update y position of viewport next redraw)
 */
Object.defineProperty(Scroller.prototype, 'verticalScrollPosition', {
    get: function () {
        return this._scrollPosition.y;
    },
    set: function (value) {
        if (this._scrollPosition.y === value) {
            return;
        }
        this._scrollPosition.y = value;
        this.scrollInvalid = true;
    }
});

/**
 * us a mask to clip content
 */
Object.defineProperty(Scroller.prototype, 'interactionMode', {
    get: function () {
        return this._interactionMode;
    },
    set: function (value) {
        if (this._interactionMode === value) {
            return;
        }
        this._interactionMode = value;
        this.refreshInteractionModeEvents();
    }
});

/**
 * us a mask to clip the content.
 */
Object.defineProperty(Scroller.prototype, 'clipContent', {
    get: function () {
        return this._clipContent;
    },
    set: function (value) {
        if (this._clipContent === value) {
            return;
        }
        this._clipContent = value;
        this.clippingInvalid = true;
    }
});

/**
 * set the viewport. This is the content you'd like to scroll.
 */
Object.defineProperty(Scroller.prototype, 'viewPort', {
    get: function () {
        return this._viewPort;
    },
    set: function (value) {
        if (this._viewPort === value) {
            return;
        }
        this._viewPort = value;
        if (this._viewPort) {
            this.addChildAt(this._viewPort, 0);
        }
        // position according to horizontal/vertical ScrollPosition
        this.scrollInvalid = true;
        this.clippingInvalid = true;
        this.sizeInvalid = true;
    }
});

/**
 * change scrollbar factory
 */
Object.defineProperty(Scroller.prototype, 'horizontalScrollBarFactory', {
    get: function () {
        return this._horizontalScrollBarFactory;
    },
    set: function (value) {
        if (this._horizontalScrollBarFactory === value) {
            return;
        }
        this._horizontalScrollBarFactory = value;
        this.scrollBarInvalid = true;
    }
});

/**
 * change scrollbar factory
 */
Object.defineProperty(Scroller.prototype, 'verticalScrollBarFactory', {
    get: function () {
        return this._verticalScrollBarFactory;
    },
    set: function (value) {
        if (this._verticalScrollBarFactory === value) {
            return;
        }
        this._verticalScrollBarFactory = value;
        this.scrollBarInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'measureViewPort', {
    get: function () {
        return this._measureViewPort;
    },
    set: function (value) {
        if (this._measureViewPort === value) {
            return;
        }
        this._measureViewPort = value;
        this.sizeInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'snapToPages', {
    get: function () {
        return this._snapToPages;
    },
    set: function (value) {
        if (this._snapToPages === value) {
            return;
        }
        this._snapToPages = value;
        this.sizeInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'horizontalScrollStep', {
    get: function () {
        return this._horizontalScrollStep;
    },
    set: function (value) {
        if (this._horizontalScrollStep === value) {
            return;
        }
        this._horizontalScrollStep = value;
        this.scrollInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'horizontalPageIndex', {
    get: function () {
        if (this.hasPendingHorizontalPageIndex) {
            return this.pendingHorizontalPageIndex;
        }
        return this._horizontalPageIndex;
    }
});

Object.defineProperty(Scroller.prototype, 'horizontalScrollPolicy', {
    get: function () {
        return this._horizontalScrollPolicy;
    },
    set: function (value) {
        if (this._horizontalScrollPolicy === value) {
            return;
        }
        this._horizontalScrollPolicy = value;
        this.scrollInvalid = true;
        this.scrollBarInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'verticalScrollStep', {
    get: function () {
        return this.actualVerticalScrollStep;
    },
    set: function (value) {
        if (this.explicitVerticalScrollStep === value) {
            return;
        }
        this.explicitVerticalScrollStep = value;
        this.scrollInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'verticalMouseWheelScrollStep', {
    get: function () {
        return this._verticalMouseWheelScrollStep;
    },
    set: function (value) {
        if (this._verticalMouseWheelScrollStep === value) {
            return;
        }
        this._verticalMouseWheelScrollStep = value;
        this.scrollInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'verticalPageIndex', {
    get: function () {
        if (this.hasPendingVerticalPageIndex) {
            return this.pendingVerticalPageIndex;
        }
        return this._verticalPageIndex;
    }
});

Object.defineProperty(Scroller.prototype, 'verticalScrollPolicy', {
    get: function () {
        if (this.hasPendingVerticalPageIndex) {
            return this.pendingVerticalPageIndex;
        }
        return this._verticalPageIndex;
    },
    set: function (value) {
        if (this._verticalScrollPolicy === value) {
            return;
        }
        this._verticalScrollPolicy = value;
        this.scrollInvalid = true;
        this.scrollBarInvalid = true;
    }
});

Object.defineProperty(Scroller.prototype, 'pageWidth', {
    get: function () {
        return this.actualPageWidth;
    },
    set: function (value) {
        if (this.explicitPageWidth === value) {
            return;
        }
        var valueIsNaN = isNaN(value);
        if (valueIsNaN && this.explicitPageWidth !== this.explicitPageWidth) {
            return;
        }
        this.explicitPageWidth = value;
        if (valueIsNaN) {
            //we need to calculate this value during validation
            this.actualPageWidth = 0;
        } else {
            this.actualPageWidth = this.explicitPageWidth;
        }
    }
});

Object.defineProperty(Scroller.prototype, 'pageHeight', {
    get: function () {
        return this.actualPageHeight;
    },
    set: function (value) {
        if (this.explicitPageHeight === value) {
            return;
        }
        var valueIsNaN = isNaN(value);
        if (valueIsNaN && this.explicitPageHeight !== this.explicitPageHeight) {
            return;
        }
        this.explicitPageHeight = value;
        if (valueIsNaN) {
            //we need to calculate this value during validation
            this.actualPageHeight = 0;
        } else {
            this.actualPageHeight = this.explicitPageHeight;
        }
    }
});

Object.defineProperty(Scroller.prototype, 'padding', {
    get: function () {
        return this._paddingTop;
    },
    set: function (value) {
        this.paddingTop = value;
        this.paddingRight = value;
        this.paddingBottom = value;
        this.paddingLeft = value;
    }
});

Object.defineProperty(Scroller.prototype, 'hasElasticEdges', {
    get: function () {
        return this._hasElasticEdges;
    },
    set: function (value) {
        this._hasElasticEdges = value;
    }
});

Object.defineProperty(Scroller.prototype, 'pageThrowDuration', {
    get: function () {
        return this._pageThrowDuration;
    },
    set: function (value) {
        this._pageThrowDuration = value;
    }
});

Object.defineProperty(Scroller.prototype, 'mouseWheelScrollDuration', {
    get: function () {
        return this._mouseWheelScrollDuration;
    },
    set: function (value) {
        this._mouseWheelScrollDuration = value;
    }
});

Object.defineProperty(Scroller.prototype, 'elasticity', {
    get: function () {
        return this._elasticity;
    },
    set: function (value) {
        this._elasticity = value;
    }
});

Object.defineProperty(Scroller.prototype, 'throwElasticity', {
    get: function () {
        return this._throwElasticity;
    },
    set: function (value) {
        this._throwElasticity = value;
    }
});

Scroller.prototype.scrollToPageIndex = function (horizontalPageIndex, verticalPageIndex, animationDuration) {
    if (isNaN(animationDuration)) {
        animationDuration = this._pageThrowDuration;
    }
    //cancel any pending scroll to a specific scroll position. we can
    //have only one type of pending scroll at a time.
    this.pendingHorizontalScrollPosition = NaN;
    this.pendingVerticalScrollPosition = NaN;
    this.hasPendingHorizontalPageIndex = this._horizontalPageIndex !== horizontalPageIndex;
    this.hasPendingVerticalPageIndex = this._verticalPageIndex !== verticalPageIndex;
    if (!this.hasPendingHorizontalPageIndex && !this.hasPendingVerticalPageIndex) {
        return;
    }
    this.pendingHorizontalPageIndex = horizontalPageIndex;
    this.pendingVerticalPageIndex = verticalPageIndex;
    this.pendingScrollDuration = animationDuration;
};

Scroller.prototype.refreshInteractionModeEvents = function () {
    if (!this.startEventsAdded &&
        (this._interactionMode === Scroller.INTERACTION_TOUCH ||
        this._interactionMode === Scroller.INTERACTION_TOUCH_AND_SCROLL_BARS)) {
        this.on('touchstart', this.onDown, this);
        this.on('mousedown', this.onDown, this);
        this.startEventsAdded = true;
    } else if (this.startEventsAdded &&
        this._interactionMode === Scroller.INTERACTION_SCROLL_BARS) {
        this.off('touchstart', this.onDown, this);
        this.off('mousedown', this.onDown, this);

        if (this.touchMoveEventsAdded) {
            this.off('touchend', this.onUp, this);
            this.off('mouseupoutside', this.onUp, this);
            this.off('mouseup', this.onUp, this);
            this.off('touchendoutside', this.onUp, this);

            // TODO: global move (add events to root element from pixi renderer?)
            this.off('touchmove', this.onMove, this);
            this.off('mousemove', this.onMove, this);
        }
        this.touchMoveEventsAdded = this.startEventsAdded = false;
    }
    // TODO: interactive scrollbars
};

Scroller.prototype.onDown = function (event) {
    this._startTouch = event.data.getLocalPosition(this);
    this._isScrollingStopped = false;

    if (!this.touchMoveEventsAdded) {
        this.on('touchend', this.onUp, this);
        this.on('mouseupoutside', this.onUp, this);
        this.on('mouseup', this.onUp, this);
        this.on('touchendoutside', this.onUp, this);

        this.on('touchmove', this.onMove, this);
        this.on('mousemove', this.onMove, this);
        this.touchMoveEventsAdded = true;
    }

    this._startScrollPosition.x = this._scrollPosition.x;
    this._startScrollPosition.y = this._scrollPosition.y;
};

Scroller.prototype.onUp = function () {
    this._isScrollingStopped = true;
};

Scroller.prototype.onMove = function (event) {
    var pos = event.data.getLocalPosition(this);
    this.checkForDrag(pos);
};

Scroller.prototype.checkForDrag = function (currentTouch) {
    if (this._isScrollingStopped) {
        return;
    }
    var horizontalMoved = Math.abs(currentTouch.x - this._startTouch.x);
    var verticalMoved = Math.abs(currentTouch.y - this._startTouch.y);

    if ((this._horizontalScrollPolicy === Scroller.SCROLL_POLICY_ON ||
        this._horizontalScrollPolicy === Scroller.SCROLL_POLICY_AUTO) &&
        !this._isDraggingHorizontally && horizontalMoved >= this.minimumDragDistance) {
        if (this.horizontalScrollBar) {
            this.revealHorizontalScrollBar();
        }
        this._startTouch.x = currentTouch.x;
        this._startScrollPosition.x = this._scrollPosition.x;
        this._isDraggingHorizontally = true;
        if (!this._isDraggingVertically) {
            this.startScroll();
        }

    }
    if ((this._verticalScrollPolicy === Scroller.SCROLL_POLICY_ON ||
        this._verticalScrollPolicy === Scroller.SCROLL_POLICY_AUTO) &&
        !this._isDraggingVertically && verticalMoved >= this.minimumDragDistance) {
        if (this.verticalScrollBar) {
            this.revealVerticalScrollBar();
        }
        this._startTouch.y = currentTouch.y;
        this._startScrollPosition.y = this._scrollPosition.y;
        this._isDraggingVertically = true;
        if (!this._isDraggingHorizontally) {
            this.startScroll();
        }
    }

    if (this._isDraggingHorizontally && !this._horizontalAutoScrollTween) {
        this.updateHorizontalScrollFromTouchPosition(currentTouch.x);
    }
    if (this._isDraggingVertically && !this._verticalAutoScrollTween) {
        this.updateVerticalScrollFromTouchPosition(currentTouch.y);
    }
};

// performance increase to avoid using call.. (10x faster)
Scroller.prototype.controlRedraw = Control.prototype.redraw;
/**
 * update before draw call
 *
 * @method redraw
 */
Scroller.prototype.redraw = function () {
    this.scrollBarInvalid = true;
    if (this.scrollBarInvalid) {
        this.createScrollBars();
    }
    if (this.clippingInvalid) {
        this.refreshMask();
    }

    if (this._viewPort && this._viewPort.updateRenderable) {
        this._viewPort.updateRenderable(
            -this._viewPort.x, -this._viewPort.y,
            this.width, this.height);
    }
    this.controlRedraw();
};

Scroller.prototype.updateHorizontalScrollFromTouchPosition = function (touchX, isScrollBar) {
    var offset;
    if (isScrollBar) {
        offset = this._startTouch.x - touchX;
    } else {
        offset = touchX - this._startTouch.x;
    }
    var position = this._startScrollPosition.x + offset;
    if (this.viewPort.width > this.width) {
        position = Math.min(position, 0);
        if (this.viewPort.width && this.viewPort.x < 0) {
            position = Math.max(position, -(this.viewPort.width - this.width));
        }
        this.viewPort.x = Math.floor(position);
    }
    this.horizontalScrollPosition = position;
};

Scroller.prototype.updateVerticalScrollFromTouchPosition = function (touchY, isScrollBar) {
    var offset;
    if (isScrollBar) {
        offset = this._startTouch.y - touchY;
    } else {
        offset = touchY - this._startTouch.y;
    }
    var position = this._startScrollPosition.y + offset;
    if (this.viewPort.height > this.height) {
        position = Math.min(position, 0);
        if (this.viewPort.height && this.viewPort.y < 0) {
            position = Math.max(position, -(this.viewPort.height - this.height));
        }
        this.viewPort.y = Math.floor(position);
    }
    this.verticalScrollPosition = position;
};

Scroller.prototype.startScroll = function () {
    if (this._isScrolling) {
        return;
    }
    this._isScrolling = true;
};

// 3333
Scroller.prototype.stopScrolling = function () {
    if (this._horizontalAutoScrollTween) {
        this._horizontalAutoScrollTween.remove();
        this._horizontalAutoScrollTween = null;
    }
    if (this._verticalAutoScrollTween) {
        this._verticalAutoScrollTween.remove();
        this._verticalAutoScrollTween = null;
    }
    this._isScrollingStopped = true;
    this._velocity.x = 0;
    this._velocity.y = 0;
    this.hideHorizontalScrollBar();
    this.hideVerticalScrollBar();
};

Scroller.prototype.scrollToPosition = function (horizontalScrollPosition, verticalScrollPosition, animationDuration) {
    if (isNaN(animationDuration)) {
        if (this._useFixedThrowDuration) {
            animationDuration = this._fixedThrowDuration;
        } else {
            Scroller.HELPER_POINT.setTo(horizontalScrollPosition - this._horizontalScrollPosition, verticalScrollPosition - this._verticalScrollPosition);
            animationDuration = this.calculateDynamicThrowDuration(Scroller.HELPER_POINT.length * this._logDecelerationRate + Scroller.MINIMUM_VELOCITY);
        }
    }
    //cancel any pending scroll to a different page. we can have only
    //one type of pending scroll at a time.
    this.hasPendingHorizontalPageIndex = false;
    this.hasPendingVerticalPageIndex = false;
    if (this.pendingHorizontalScrollPosition === horizontalScrollPosition &&
        this.pendingVerticalScrollPosition === verticalScrollPosition &&
        this.pendingScrollDuration === animationDuration) {
        return;
    }
    this.pendingHorizontalScrollPosition = horizontalScrollPosition;
    this.pendingVerticalScrollPosition = verticalScrollPosition;
    this.pendingScrollDuration = animationDuration;
};

Scroller.prototype.handlePendingScroll = function () {
    if (!isNaN(this.pendingHorizontalScrollPosition) || !isNaN(this.pendingVerticalScrollPosition)) {
        this.throwTo(this.pendingHorizontalScrollPosition, this.pendingVerticalScrollPosition, this.pendingScrollDuration);
        this.pendingHorizontalScrollPosition = NaN;
        this.pendingVerticalScrollPosition = NaN;
    }
    if (this.hasPendingHorizontalPageIndex && this.hasPendingVerticalPageIndex) {
        //both
        this.throwToPage(this.pendingHorizontalPageIndex, this.pendingVerticalPageIndex, this.pendingScrollDuration);
    }
    else if (this.hasPendingHorizontalPageIndex) {
        //horizontal only
        this.throwToPage(this.pendingHorizontalPageIndex, this._verticalPageIndex, this.pendingScrollDuration);
    }
    else if (this.hasPendingVerticalPageIndex) {
        //vertical only
        this.throwToPage(this._horizontalPageIndex, this.pendingVerticalPageIndex, this.pendingScrollDuration);
    }
    this.hasPendingHorizontalPageIndex = false;
    this.hasPendingVerticalPageIndex = false;
};

Scroller.prototype.completeScroll = function () {
    if (!this._isScrolling || this._verticalAutoScrollTween || this._horizontalAutoScrollTween ||
        this._isDraggingHorizontally || this._isDraggingVertically ||
        this._horizontalScrollBarIsScrolling || this._verticalScrollBarIsScrolling) {
        return;
    }
    this._isScrolling = false;
    this.hideHorizontalScrollBar();
    this.hideVerticalScrollBar();
};

Scroller.prototype.revealScrollBars = function () {
    this.isScrollBarRevealPending = true;
};

Scroller.prototype.refreshEnabled = function () {
    if (this._viewPort) {
        this._viewPort.enabled = this.enabled;
    }
    if (this.horizontalScrollBar) {
        this.horizontalScrollBar.enabled = this.enabled;
    }
    if (this.verticalScrollBar) {
        this.verticalScrollBar.enabled = this.enabled;
    }
};

Scroller.prototype.refreshScrollValues = function () {
    this.refreshScrollSteps();

    var oldMaxHSP = this._maxHorizontalScrollPosition;
    var oldMaxVSP = this._maxVerticalScrollPosition;
    this.refreshMinAndMaxScrollPositions();
    var maximumPositionsChanged = this._maxHorizontalScrollPosition !== oldMaxHSP || this._maxVerticalScrollPosition !== oldMaxVSP;
    if (maximumPositionsChanged && this._touchPointID < 0) {
        this.clampScrollPositions();
    }

    this.refreshPageCount();
    this.refreshPageIndices();
};

Scroller.prototype.refreshPageCount = function () {
    if (this._snapToPages) {
        var horizontalScrollRange = this._maxHorizontalScrollPosition - this._minHorizontalScrollPosition;
        var roundedDownRange;
        if (horizontalScrollRange === Number.POSITIVE_INFINITY) {
            //trying to put positive infinity into an int results in 0
            //so we need a special case to provide a large int value.
            if (this._minHorizontalScrollPosition === Number.NEGATIVE_INFINITY) {
                this._minHorizontalPageIndex = Number.MIN_SAFE_INTEGER;
            } else {
                this._minHorizontalPageIndex = 0;
            }
            this._maxHorizontalPageIndex = Number.MAX_SAFE_INTEGER;
        } else {
            this._minHorizontalPageIndex = 0;
            //floating point errors could result in the max page index
            //being 1 larger than it should be.
            roundedDownRange =
                Math.floor(horizontalScrollRange / this.actualPageWidth) * this.actualPageWidth;
            if ((horizontalScrollRange - roundedDownRange) < Scroller.FUZZY_PAGE_SIZE_PADDING) {
                horizontalScrollRange = roundedDownRange;
            }
            this._maxHorizontalPageIndex = Math.ceil(horizontalScrollRange / this.actualPageWidth);
        }

        var verticalScrollRange = this._maxVerticalScrollPosition - this._minVerticalScrollPosition;
        if (verticalScrollRange === Number.POSITIVE_INFINITY) {
            //trying to put positive infinity into an int results in 0
            //so we need a special case to provide a large int value.
            if (this._minVerticalScrollPosition === Number.NEGATIVE_INFINITY) {
                this._minVerticalPageIndex = Number.MIN_SAFE_INTEGER;
            } else {
                this._minVerticalPageIndex = 0;
            }
            this._maxVerticalPageIndex = Number.MAX_SAFE_INTEGER;
        } else {
            this._minVerticalPageIndex = 0;
            //floating point errors could result in the max page index
            //being 1 larger than it should be.
            roundedDownRange =
                Math.floor(verticalScrollRange / this.actualPageHeight) * this.actualPageHeight;
            if ((verticalScrollRange - roundedDownRange) < Scroller.FUZZY_PAGE_SIZE_PADDING) {
                verticalScrollRange = roundedDownRange;
            }
            this._maxVerticalPageIndex = Math.ceil(verticalScrollRange / this.actualPageHeight);
        }
    } else {
        this._maxHorizontalPageIndex = 0;
        this._maxHorizontalPageIndex = 0;
        this._minVerticalPageIndex = 0;
        this._maxVerticalPageIndex = 0;
    }
};

Scroller.prototype.clampScrollPositions = function () {
    if (!this._horizontalAutoScrollTween) {
        var targetHorizontalScrollPosition = this._horizontalScrollPosition;
        if (targetHorizontalScrollPosition < this._minHorizontalScrollPosition) {
            targetHorizontalScrollPosition = this._minHorizontalScrollPosition;
        }
        else if (targetHorizontalScrollPosition > this._maxHorizontalScrollPosition) {
            targetHorizontalScrollPosition = this._maxHorizontalScrollPosition;
        }
        this.horizontalScrollPosition = targetHorizontalScrollPosition;
    }
};

Scroller.prototype.refreshScrollSteps = function () {
    if (this.explicitHorizontalScrollStep !== this.explicitHorizontalScrollStep) //isNaN
    {
        if (this._viewPort) {
            this.actualHorizontalScrollStep = this._viewPort.horizontalScrollStep;
        }
        else {
            this.actualHorizontalScrollStep = 1;
        }
    }
    else {
        this.actualHorizontalScrollStep = this.explicitHorizontalScrollStep;
    }
    if (this.explicitVerticalScrollStep !== this.explicitVerticalScrollStep) //isNaN
    {
        if (this._viewPort) {
            this.actualVerticalScrollStep = this._viewPort.verticalScrollStep;
        }
        else {
            this.actualVerticalScrollStep = 1;
        }
    }
    else {
        this.actualVerticalScrollStep = this.explicitVerticalScrollStep;
    }
};

Scroller.prototype.refreshMinAndMaxScrollPositions = function () {
    var visibleViewPortWidth = this.actualWidth - (this._viewPortOffset.left + this._viewPortOffset.right);
    var visibleViewPortHeight = this.actualHeight - (this._viewPortOffset.top + this._viewPortOffset.bottom);
    if (this.explicitPageWidth !== this.explicitPageWidth) { //isNaN
        this.actualPageWidth = visibleViewPortWidth;
    }
    if (this.explicitPageHeight !== this.explicitPageHeight) { //isNaN
        this.actualPageHeight = visibleViewPortHeight;
    }
    if (this._viewPort) {
        this._minHorizontalScrollPosition = this._viewPort.content.x;
        if (this._viewPort.width === Number.POSITIVE_INFINITY) {
            //we don't want to risk the possibility of negative infinity
            //being added to positive infinity. the result is NaN.
            this._maxHorizontalScrollPosition = Number.POSITIVE_INFINITY;
        } else {
            this._maxHorizontalScrollPosition = this._minHorizontalScrollPosition + this._viewPort.width - visibleViewPortWidth;
        }
        if (this._maxHorizontalScrollPosition < this._minHorizontalScrollPosition) {
            this._maxHorizontalScrollPosition = this._minHorizontalScrollPosition;
        }
        this._minVerticalScrollPosition = this._viewPort.content.y;
        if (this._viewPort.height === Number.POSITIVE_INFINITY) {
            //we don't want to risk the possibility of negative infinity
            //being added to positive infinity. the result is NaN.
            this._maxVerticalScrollPosition = Number.POSITIVE_INFINITY;
        } else {
            this._maxVerticalScrollPosition = this._minVerticalScrollPosition + this._viewPort.height - visibleViewPortHeight;
        }
        if (this._maxVerticalScrollPosition < this._minVerticalScrollPosition) {
            this._maxVerticalScrollPosition = this._minVerticalScrollPosition;
        }
    } else {
        this._minHorizontalScrollPosition = 0;
        this._minVerticalScrollPosition = 0;
        this._maxHorizontalScrollPosition = 0;
        this._maxVerticalScrollPosition = 0;
    }
};

Scroller.prototype.showOrHideChildren = function () {
    var childCount = this.numRawChildrenInternal;
    if (this._touchBlocker !== null && this._touchBlocker.parent !== null) {
        //keep scroll bars below the touch blocker, if it exists
        childCount--;
    }
    if (this.verticalScrollBar) {
        this.verticalScrollBar.visible = this._hasVerticalScrollBar;
        this.verticalScrollBar.touchable =
            this._hasVerticalScrollBar && this._interactionMode !== Scroller.INTERACTION_TOUCH_AND_SCROLL_BARS;
        // this.setRawChildIndexInternal(DisplayObject(this.verticalScrollBar), childCount - 1);
    }
    if (this.horizontalScrollBar) {
        this.horizontalScrollBar.visible = this._hasHorizontalScrollBar;
        this.horizontalScrollBar.touchable =
            this._hasHorizontalScrollBar && this._interactionMode !== Scroller.INTERACTION_TOUCH_AND_SCROLL_BARS;
        //     if(this.verticalScrollBar) {
        //         this.setRawChildIndexInternal(DisplayObject(this.horizontalScrollBar), childCount - 2);
        //     } else {
        //         this.setRawChildIndexInternal(DisplayObject(this.horizontalScrollBar), childCount - 1);
        //     }
    }

};

Scroller.prototype.calculateViewPortOffsetsForFixedVerticalScrollBar = function (forceScrollBars, useActualBounds) {
    forceScrollBars = forceScrollBars || false;
    useActualBounds = useActualBounds || false;
    if (this.verticalScrollBar && (this._measureViewPort || useActualBounds)) {
        var scrollerHeight = useActualBounds ? this.actualHeight : this._explicitHeight;
        var totalHeight = this._viewPort.height + this._viewPortOffset.top + this._viewPortOffset.bottom;
        this._hasVerticalScrollBar =
            forceScrollBars || this._verticalScrollPolicy === Scroller.SCROLL_POLICY_ON ||
            ((totalHeight > scrollerHeight || totalHeight > this._explicitMaxHeight) &&
            this._verticalScrollPolicy !== Scroller.SCROLL_POLICY_OFF);
    } else {
        this._hasVerticalScrollBar = false;
    }
};

Scroller.prototype.calculateViewPortOffsets = function (forceScrollBars, useActualBounds) {
    forceScrollBars = forceScrollBars || false;
    useActualBounds = useActualBounds || false;
    //in fixed mode, if we determine that scrolling is required, we
    //remember the offsets for later. if scrolling is not needed, then
    //we will ignore the offsets from here forward
    this._viewPortOffset.top = this._paddingTop;
    this._viewPortOffset.rigth = this._paddingRight;
    this._viewPortOffset.bottom = this._paddingBottom;
    this._viewPortOffset.left = this._paddingLeft;
    //we need to double check the horizontal scroll bar if the scroll
    //bars are fixed because adding a vertical scroll bar may require a
    //horizontal one too.
};

Scroller.prototype.throwToPage = function (targetHorizontalPageIndex, targetVerticalPageIndex, duration) {
    duration = duration || 0.5;
    var targetHorizontalScrollPosition = this._horizontalScrollPosition;
    if (targetHorizontalPageIndex >= this._minHorizontalPageIndex) {
        targetHorizontalScrollPosition = this.actualPageWidth * targetHorizontalPageIndex;
    }
    if (targetHorizontalScrollPosition < this._minHorizontalScrollPosition) {
        targetHorizontalScrollPosition = this._minHorizontalScrollPosition;
    }
    if (targetHorizontalScrollPosition > this._maxHorizontalScrollPosition) {
        targetHorizontalScrollPosition = this._maxHorizontalScrollPosition;
    }
    var targetVerticalScrollPosition = this._verticalScrollPosition;
    if (targetVerticalPageIndex >= this._minVerticalPageIndex) {
        targetVerticalScrollPosition = this.actualPageHeight * targetVerticalPageIndex;
    }
    if (targetVerticalScrollPosition < this._minVerticalScrollPosition) {
        targetVerticalScrollPosition = this._minVerticalScrollPosition;
    }
    if (targetVerticalScrollPosition > this._maxVerticalScrollPosition) {
        targetVerticalScrollPosition = this._maxVerticalScrollPosition;
    }
    if (duration > 0) {
        this.throwTo(targetHorizontalScrollPosition, targetVerticalScrollPosition, duration);
    } else {
        this.horizontalScrollPosition = targetHorizontalScrollPosition;
        this.verticalScrollPosition = targetVerticalScrollPosition;
    }
    if (targetHorizontalPageIndex >= this._minHorizontalPageIndex) {
        this._horizontalPageIndex = targetHorizontalPageIndex;
    }
    if (targetVerticalPageIndex >= this._minVerticalPageIndex) {
        this._verticalPageIndex = targetVerticalPageIndex;
    }
};

Scroller.prototype.horizontalScrollBarHideTweenOnComplete = function () {
    this._horizontalScrollBarHideTween = null;
};

Scroller.prototype.verticalScrollBarHideTweenOnComplete = function () {
    this._verticalScrollBarHideTween = null;
};

Scroller.prototype.scrollerEnterFrameHandler = function () {
    this.saveVelocity();
};

/**
 * update the rectangle that defines the clipping area
 */
Scroller.prototype.refreshMask = function () {
    if (!this._clipContent) {
        if (this._viewPort) {
            this._viewPort.mask = null;
        }
        return;
    }
    var clipWidth = this.width - this._viewPortOffset.left - this._viewPortOffset.right;
    if (clipWidth < 0 || isNaN(clipWidth)) {
        clipWidth = 0;
    }
    var clipHeight = this.height - this._viewPortOffset.top - this._viewPortOffset.bottom;
    if (clipHeight < 0 || isNaN(clipHeight)) {
        clipHeight = 0;
    }
    if (!this.mask) {
        this.mask = new PIXI.Graphics();
    }
    var global = this.toGlobal(new PIXI.Point(0, 0));
    this.mask.clear()
        .beginFill('#fff', 1)
        .drawRect(
            global.x,
            global.y,
            clipWidth,
            clipHeight)
        .endFill();
    this.clippingInvalid = false;
};

/**
 * Creates and adds the <code>horizontalScrollBar</code> and
 * <code>verticalScrollBar</code> sub-components and removes the old
 * instances, if they exist.
 *
 * <p>Meant for internal use, and subclasses may override this function
 * with a custom implementation.</p>
 *
 * @see #horizontalScrollBar
 * @see #verticalScrollBar
 * @see #horizontalScrollBarFactory
 * @see #verticalScrollBarFactory
 */
Scroller.prototype.createScrollBars = function () {
    if(this.horizontalScrollBar) {
        this.removeChild(this.horizontalScrollBar);
        this.horizontalScrollBar = null;
    }
    if(this.verticalScrollBar) {
        this.removeChild(this.verticalScrollBar);
        this.verticalScrollBar = null;
    }
    this.horizontalScrollBar = this._horizontalScrollBarFactory(Scrollable.HORIZONTAL);
    this.verticalScrollBar = this._verticalScrollBarFactory(Scrollable.VERTICAL);
};

Scroller.prototype.defaultScrollBarFactory = function (direction) {
    // TODO: SimpleScrollBar (like feathers?)
    var sb = new ScrollBar(direction, this.theme);
    if (direction === Scrollable.HORIZONTAL) {
        sb.skinName = this.horizontalScrollBarStyleName;
    } else {
        sb.skinName = this.verticalScrollBarStyleName;
    }
    return sb;
};

Scroller.prototype.revealHorizontalScrollBar = function () {
    if (this.horizontalScrollBar) {
        this.addChild(this.horizontalScrollBar);
    }
};

Scroller.prototype.revealVerticalScrollBar = function () {
    if (this.verticalScrollBar) {
        this.addChild(this.verticalScrollBar);
    }
};

Scroller.prototype.hideHorizontalScrollBar = function () {
    if (this.horizontalScrollBar) {
        this.removeChild(this.horizontalScrollBar);
    }
};

Scroller.prototype.hideVerticalScrollBar = function () {
    if (this.verticalScrollBar) {
        this.removeChild(this.verticalScrollBar);
    }
};

Scroller.prototype.throwHorizontally = function (pixelsPerMS) {
    var absPixelsPerMS = Math.abs(pixelsPerMS);
    if (absPixelsPerMS <= Scroller.MINIMUM_VELOCITY) {
        this.finishScrollingHorizontally();
        return;
    }

    var duration = this._fixedThrowDuration;
    if (!this._useFixedThrowDuration) {
        duration = this.calculateDynamicThrowDuration(pixelsPerMS);
    }
    this.throwTo(this._horizontalScrollPosition + this.calculateThrowDistance(pixelsPerMS), NaN, duration);
};

Scroller.prototype.throwVertically = function (pixelsPerMS) {
    var absPixelsPerMS = Math.abs(pixelsPerMS);
    if (absPixelsPerMS <= Scroller.MINIMUM_VELOCITY) {
        this.finishScrollingVertically();
        return;
    }

    var duration = this._fixedThrowDuration;
    if (!this._useFixedThrowDuration) {
        duration = this.calculateDynamicThrowDuration(pixelsPerMS);
    }
    this.throwTo(NaN, this._verticalScrollPosition + this.calculateThrowDistance(pixelsPerMS), duration);
};

/**
 * @private
 */
Scroller.prototype.calculateDynamicThrowDuration = function (pixelsPerMS) {
    return (Math.log(Scroller.MINIMUM_VELOCITY / Math.abs(pixelsPerMS)) / this._logDecelerationRate) / 1000;
};

/**
 * @private
 */
Scroller.prototype.calculateThrowDistance = function (pixelsPerMS) {
    return (pixelsPerMS - Scroller.MINIMUM_VELOCITY) / this._logDecelerationRate;
};

/**
 * @private
 */
Scroller.prototype.finishScrollingHorizontally = function () {
    var targetHorizontalScrollPosition = NaN;
    if (this._horizontalScrollPosition < this._minHorizontalScrollPosition) {
        targetHorizontalScrollPosition = this._minHorizontalScrollPosition;
    } else if (this._horizontalScrollPosition > this._maxHorizontalScrollPosition) {
        targetHorizontalScrollPosition = this._maxHorizontalScrollPosition;
    }

    this._isDraggingHorizontally = false;
    if (targetHorizontalScrollPosition !== targetHorizontalScrollPosition) { //isNaN
        this.completeScroll();
    } else if (Math.abs(targetHorizontalScrollPosition - this._horizontalScrollPosition) < 1) {
        //this distance is too small to animate. just finish now.
        this.horizontalScrollPosition = targetHorizontalScrollPosition;
        this.completeScroll();
    } else {
        this.throwTo(targetHorizontalScrollPosition, NaN, this._elasticSnapDuration);
    }
};

/**
 * @private
 */
Scroller.prototype.finishScrollingVertically = function () {
    var targetVerticalScrollPosition = NaN;
    if (this._verticalScrollPosition < this._minVerticalScrollPosition) {
        targetVerticalScrollPosition = this._minVerticalScrollPosition;
    } else if (this._verticalScrollPosition > this._maxVerticalScrollPosition) {
        targetVerticalScrollPosition = this._maxVerticalScrollPosition;
    }

    this._isDraggingVertically = false;
    if (targetVerticalScrollPosition !== targetVerticalScrollPosition) //isNaN
    {
        this.completeScroll();
    }
    else if (Math.abs(targetVerticalScrollPosition - this._verticalScrollPosition) < 1) {
        //this distance is too small to animate. just finish now.
        this.verticalScrollPosition = targetVerticalScrollPosition;
        this.completeScroll();
    }
    else {
        this.throwTo(NaN, targetVerticalScrollPosition, this._elasticSnapDuration);
    }
};

/**
 * manage tween to throw to horizontal or vertical position
 * call finishScrolling when tween reaches the end position
 *
 * @param targetPosition {number} target position in pixel
 * @param direction {String} direction ('horizontal' or 'vertical')
 * @param duration {number} time needed to reach target position (in ms)
 */
Scroller.prototype._throwToTween = function (targetPosition, direction, duration) {
    if (!this.tweens) {
        this.tweens = {};
    }
    // remove old tween
    var tween;
    if (this.tweens.hasOwnProperty(direction)) {
        tween = this.tweens[direction];
        tween.remove();
        delete this.tweens[direction];
    }

    tween = new Tween(this._viewport, duration);
    this.tween[direction] = tween;
    var to = {};
    to[direction + 'ScrollPosition'] = targetPosition;
    this.tween.to(to);

    return targetPosition;
};

/**
 * throw the scroller to the specified position
 * @param targetHorizontalScrollPosition as PIXI.Point
 * @param targetVerticalScrollPosition as PIXI.Point
 * @param duration
 */
//TODO: see https://github.com/BowlerHatLLC/feathers/blob/master/source/feathers/controls/Scroller.as#L4939
Scroller.prototype.throwTo = function (targetHorizontalScrollPosition, targetVerticalScrollPosition, duration) {
    duration = duration || 500;

    var verticalScrollPosition = this._throwToTween(targetHorizontalScrollPosition, 'horizontal');
    var horizontalScrollPosition = this._throwToTween(targetVerticalScrollPosition, 'vertical');
    var changedPosition = false;
    if (verticalScrollPosition !== this.verticalScrollPosition) {
        changedPosition = true;
        this.revealVerticalScrollBar();
        this.startScroll();
        // pass
        if (duration === 0) {
            this.verticalScrollPosition = targetVerticalScrollPosition;
        }
        // else {}
    } else {
        this.finishScrollingVertically();
    }
    if (horizontalScrollPosition !== this.horizontalScrollPosition) {
        changedPosition = true;
        this.revealHorizontalScrollBar();
        this.startScroll();
        // pass
        if (duration === 0) {
            this.horizontalScrollPosition = targetHorizontalScrollPosition;
        }
        // else {}
    } else {
        this.finishScrollingHorizontally();
    }


    if (changedPosition && duration === 0) {
        this.completeScroll();
    }
};

Scroller.prototype.direction = function () {
    var scrollAuto =
        this._verticalScrollPolicy === Scroller.SCROLL_POLICY_AUTO &&
        this._horizontalScrollPolicy === Scroller.SCROLL_POLICY_AUTO;
    var scroll = 'vertical';
    var scrollVertical =
        this._verticalScrollPolicy === Scroller.SCROLL_POLICY_AUTO ||
        this._verticalScrollPolicy === Scroller.SCROLL_POLICY_ON;
    var scrollHorizontal =
        this._horizontalScrollPolicy === Scroller.SCROLL_POLICY_AUTO ||
        this._horizontalScrollPolicy === Scroller.SCROLL_POLICY_ON;


    // if the scroll direction is set to SCROLL_AUTO we check, if the
    // layout of the content is set to horizontal or the content
    // width is bigger than the current
    if (!scrollVertical || scrollHorizontal ||
        (scrollAuto && (this.layoutHorizontalAlign() || this.upright()) )) {
        scroll = 'horizontal';
    }
    return scroll;
};


/***/ }),
/* 10 */
/***/ (function(module, exports) {

/**
 * basic layout stub - see LayoutAlignment
 *
 * @class Layout
 * @memberof GOWN.layout
 * @constructor
 */
function Layout() {
    this.gap = 0;
    this.padding = 0;
    this.layoutChildren = true;
}

module.exports = Layout;

/**
 * If the total item height is smaller than the height of the bounds,
 * the items will be aligned to the top.
 *
 * @property VERTICAL_ALIGN_TOP
 * @static
 */
Layout.VERTICAL_ALIGN_TOP = 'top';

/**
 * If the total item height is smaller than the height of the bounds,
 * the items will be aligned to the middle.
 *
 * @property VERTICAL_ALIGN_MIDDLE
 * @static
 */
Layout.VERTICAL_ALIGN_MIDDLE = 'middle';

/**
 * Alignment justified
 *
 * @property ALIGN_JUSTIFY
 * @static
 */
Layout.ALIGN_JUSTIFY = 'justify';

/**
 * If the total item height is smaller than the height of the bounds,
 * the items will be aligned to the bottom.
 *
 * @property VERTICAL_ALIGN_BOTTOM
 * @static
 */
Layout.VERTICAL_ALIGN_BOTTOM = 'bottom';

/**
 * If the total item width is smaller than the width of the bounds, the
 * items will be aligned to the left.
 *
 * @property HORIZONTAL_ALIGN_LEFT
 * @static
 */
Layout.HORIZONTAL_ALIGN_LEFT = 'left';

/**
 * If the total item width is smaller than the width of the bounds, the
 * items will be aligned to the center.
 *
 * @property HORIZONTAL_ALIGN_CENTER
 * @static
 */
Layout.HORIZONTAL_ALIGN_CENTER = 'center';

/**
 * If the total item width is smaller than the width of the bounds, the
 * items will be aligned to the right.
 *
 * @property HORIZONTAL_ALIGN_RIGHT
 * @static
 */
Layout.HORIZONTAL_ALIGN_RIGHT = 'right';



/**
 * The space, in pixels, between items.
 *
 * @property gap
 * @type Number
 */
Object.defineProperty(Layout.prototype, 'gap', {
    get: function() {
        return this._gap;
    },
    set: function(value) {
        if(this._gap === value) {
            return;
        }
        this._gap = value;
        this._needUpdate = true;
    }
});

/**
 * Indicates if the layout needs to be rearranged.
 *
 * @property needUpdate
 * @readonly
 */
Object.defineProperty(Layout.prototype, 'needUpdate', {
    get: function() {
        return this._needUpdate;
    }
});

/**
 * shotrtcut to set all paddings (left, right, top, bottom)
 *
 * @property padding
 * @type Number
 */
Object.defineProperty(Layout.prototype, 'padding', {
    set: function(value) {
        this._paddingLeft = value;
        this._paddingRight = value;
        this._paddingBottom = value;
        this._paddingTop = value;
        this._needUpdate = true;
    },
    get: function (){
        // just return paddingTop, because we do not save the
        // overall padding value (just like feathers)
        return this._paddingTop;
    }
});

/**
 * The minimum space, in pixels, above the items.
 *
 * @default 0
 * @property paddingTop
 * @type Number
 */
Object.defineProperty(Layout.prototype, 'paddingTop', {
    get:  function() {
        return this._paddingTop;
    },
    set: function(value) {
        if(this._paddingTop === value) {
            return;
        }
        this._paddingTop = value;
        this._needUpdate = true;
    }
});

/**
 * The minimum space, in pixels, below the items.
 *
 * @default 0
 * @property paddingTop
 * @type Number
 */
Object.defineProperty(Layout.prototype, 'paddingBottom', {
    get:  function() {
        return this._paddingBottom;
    },
    set: function(value) {
        if(this._paddingBottom === value) {
            return;
        }
        this._paddingBottom = value;
        this._needUpdate = true;
    }
});

/**
 * The space, in pixels, that appears to the left, before the first
 * item.
 *
 * @default 0
 * @property paddingLeft
 * @type Number
 */
Object.defineProperty(Layout.prototype, 'paddingLeft', {
    get:  function() {
        return this._paddingLeft;
    },
    set: function(value) {
        if(this._paddingLeft === value) {
            return;
        }
        this._paddingLeft = value;
        this._needUpdate = true;
    }
});

/**
 * The space, in pixels, that appears to the right, after the last item.
 *
 * @default 0
 * @property paddingLeft
 * @type Number
 */
Object.defineProperty(Layout.prototype, 'paddingRight', {
    get:  function() {
        return this._paddingRight;
    },
    set: function(value) {
        if(this._paddingRight === value) {
            return;
        }
        this._paddingRight = value;
        this._needUpdate = true;
    }
});

/**
 * Position (and possibly resizes) the supplied items.
 *
 * @method layout
 * @param items items that will be layouted {Array}
 * @param viewPortBounds {ViewPortBounds}
 */
/* jshint unused: false */
Layout.prototype.layout = function (items, viewPortBounds) {
};


/***/ }),
/* 11 */
/***/ (function(module, exports, __webpack_require__) {

var Layout = __webpack_require__(10);
var itemDimensions = __webpack_require__(13);

/**
 * basic layout
 *
 * @class LayoutAlignment
 * @extends GOWN.layout.Layout
 * @memberof GOWN.layout
 * @constructor
 */
function LayoutAlignment() {
    Layout.call(this);
}

LayoutAlignment.prototype = Object.create( Layout.prototype );
LayoutAlignment.prototype.constructor = LayoutAlignment;
module.exports = LayoutAlignment;

LayoutAlignment.VERTICAL_ALIGNMENT = 'vertical';
LayoutAlignment.HORIZONTAL_ALIGNMENT = 'horizontal';

/**
* apply percentage width/height to items.
* this will use the explicit width/height and apply it to all items
* according to its percentages
*
* percentages have higher priorities than fixed values.
* So if you set a width higher than 0 but also percentWidth,
* the width will be recalculated according to percentWidth.
*
* @method inheritPercent
* @param items
* @param explicit space we have for the components
 */
LayoutAlignment.prototype.applyFixedPercent = function(items, explicit, alignment) {
    var itemCount = items.length;
    var i, item, itemPercent;
    for (i = 0; i < itemCount; i++) {
        item = items[i];
        // note: this is the opposide of what we normally want
        itemPercent = 0;
        if (alignment === LayoutAlignment.HORIZONTAL_ALIGNMENT) {
            itemPercent = item.percentWidth;
        } else {
            itemPercent = item.percentHeight;
        }
        if (itemPercent > 0) {
            if (alignment === LayoutAlignment.HORIZONTAL_ALIGNMENT) {
                item.width = explicit * itemPercent / 100;
            } else {
                item.height = explicit * itemPercent / 100;
            }
        }
    }
};

/**
 * apply percentage width/height to items.
 * this will stack items on top/aside of each other
 *
 * percentages have higher priorities than fixed values.
 * So if you set a width higher than 0 but also percentWidth,
 * the width will be recalculated according to percentWidth.
 *
 * @method applyPercent
 * @param items
 * @param explicit space we have for the components
 * (this function will handle padding and gap, so the explicitWidth is
 *  for the whole available width)
 */
LayoutAlignment.prototype.applyPercent = function(items, explicit) {
    var _hor = (this.alignment === LayoutAlignment.HORIZONTAL_ALIGNMENT);

    var itemCount = items.length;
    var remaining = explicit;
    var totalExplicit = 0;
    var totalPercent = 0;

    var i, itemPercent, item;
    // sum up width/height required for all items
    for (i = 0; i < itemCount; i++) {
        item = items[i];
        var itemSpace;

        var dimensions = itemDimensions(item);

        itemPercent = _hor ? item.percentWidth : item.percentHeight;
        itemSpace = _hor ? dimensions[0] : dimensions[1];

        if (!isNaN(itemPercent) && itemPercent !== undefined &&
            itemPercent !== null) {
            totalPercent += itemPercent;
        } else if (!isNaN(itemSpace)) {
            // no percentWidth/percentHeight set for this item
            totalExplicit += itemSpace;
        }
    }

    // add space for all gaps
    totalExplicit += this._firstGap > 0 ? this._firstGap : this._gap;
    totalExplicit += (this._gap * (itemCount - 3));
    totalExplicit += this._lastGap > 0 ? this._lastGap : this._gap;

    var padding = _hor ?
        this._paddingLeft + this._paddingRight :
        this._paddingTop + this._paddingBottom;
    totalExplicit += padding;

    // use whole available space - if we do not sum up to 100 we will
    // stretch the items
    if(totalPercent < 100) {
        totalPercent = 100;
    }

    var percentToPixels = (remaining - totalExplicit) / totalPercent;
    // claculate width/height for each item based on remaining width/height
    this.applyFixedPercent(items, percentToPixels * 100, this.alignment);
};

/**
 * get current gap (includes first and last gap)
 *
 * @method _currentGap
 * @private
 * @param i current item position
 * @param items list of items (to determine if we are at the last gap)
 */
LayoutAlignment.prototype._currentGap = function(i, items) {
    if(!isNaN(this._firstGap) && i === 0)
    {
        return this._firstGap;
    }
    else if(!isNaN(this._lastGap) && i > 0 && i === items.length - 2)
    {
        return this._lastGap;
    }
    return this._gap;
};

/**
 * calculate layout for container (and its children)
 */
LayoutAlignment.prototype.layoutContainer = function(container) {
    var dimensions = itemDimensions(container);
    return this.layout(container.children, dimensions[0], dimensions[1]);

};

/**
 * Position (and possibly resizes) the supplied items.
 *
 * @method layout
 * @param items items that will be layouted {Array}
 * @param maxWidth max. width for the items {Number}
 * @param maxWidth max. height for the items {Number}
 */
LayoutAlignment.prototype.layout = function(items, maxWidth, maxHeight) {
    var _hor = (this.alignment === LayoutAlignment.HORIZONTAL_ALIGNMENT);

    // width/height the current layout takes
    var width = 0;
    var height = 0;
    var paddingStart = _hor ? this._paddingLeft : this._paddingTop;

    // recalculate width/height for items with percentages
    this.applyPercent(items, _hor ? maxWidth : maxHeight);
    this.applyFixedPercent(items, _hor ? maxHeight : maxWidth,
        _hor ?
            LayoutAlignment.VERTICAL_ALIGNMENT :
            LayoutAlignment.HORIZONTAL_ALIGNMENT);

    var position = paddingStart;
    var itemSpace, itemWidth, itemHeight;
    var dimensions;
    // calculate item position (x/y coordinates)
    for(var i = 0; i < items.length; i++)
    {
        var item = items[i];

        dimensions = itemDimensions(item);
        itemWidth = dimensions[0];
        itemHeight = dimensions[1];

        // move item to position calculated in previous loop
        if (_hor) {
            item.x = Math.floor(position);
            // set height of highest item
            height = Math.max(itemHeight, height);
        } else {
            item.y = Math.floor(position);
            // set width of widest item
            width = Math.max(itemWidth, width);
        }
        itemSpace = _hor ? itemWidth : itemHeight;
        // calculate position for next item
        position += itemSpace + this._currentGap(i, items);

        // if the item has a layout and children, layout the children
        if (this.layoutChildren && item.children &&
            item.layout && item.layout.layout) {
            item.layout.layout(item.children, itemWidth, itemHeight);
        }
    }
    if (_hor) {
        width = position;
    } else {
        height = position;
    }
    this._needUpdate = false;

    return [width, height];
};

/**
 * The space between the first and second element
 *
 * @property firstGap
 * @type String
 */
Object.defineProperty(LayoutAlignment.prototype, 'firstGap', {
    set: function(value) {
        if (value === this._firstGap) {
            return;
        }
        this._firstGap = value;
        this._needUpdate = true;
    },
    get: function() {
        return this._firstGap;
    }
});

/**
 * The space between the last and second-to-last element
 *
 * @property firstGap
 * @type String
 */
Object.defineProperty(LayoutAlignment.prototype, 'lastGap', {
    set: function(value) {
        if (value === this._lastGap) {
            return;
        }
        this._lastGap = value;
        this._needUpdate = true;
    },
    get: function() {
        return this._lastGap;
    }
});


/***/ }),
/* 12 */
/***/ (function(module, exports, __webpack_require__) {

var Layout = __webpack_require__(10);
var itemDimensions = __webpack_require__(13);

/**
 * TiledLayout a layout for tiled rows/columns
 *
 * @class TiledLayout
 * @extends GOWN.layout.Layout
 * @memberof GOWN.layout
 * @constructor
 */
function TiledLayout() {
    Layout.call(this);
    this._useSquareTiles = false;
    this._horizontalGap = 0;
    this._verticalGap = 0;
    this._tileHorizontalAlign = TiledLayout.TILE_HORIZONTAL_ALIGN_CENTER;
    this._tileVerticalAlign = TiledLayout.TILE_VERTICAL_ALIGN_MIDDLE;
    this._paging = TiledLayout.PAGING_NONE;
    this._orientation = TiledLayout.ORIENTATION_ROWS;
    this._needUpdate = true;
}

TiledLayout.prototype = Object.create( Layout.prototype );
TiledLayout.prototype.constructor = TiledLayout;
module.exports = TiledLayout;


TiledLayout.ORIENTATION_ROWS = 'rows';
TiledLayout.ORIENTATION_COLUMNS = 'columns';

/**
 * If an item height is smaller than the height of a tile, the item will
 * be aligned to the top edge of the tile.
 *
 * @property TILE_VERTICAL_ALIGN_TOP
 * @static
 */
TiledLayout.TILE_VERTICAL_ALIGN_TOP = 'top';

/**
 * If an item height is smaller than the height of a tile, the item will
 * be aligned to the middle of the tile.
 *
 * @property TILE_VERTICAL_ALIGN_MIDDLE
 * @static
 */
TiledLayout.TILE_VERTICAL_ALIGN_MIDDLE = 'middle';

/**
 * If an item height is smaller than the height of a tile, the item will
 * be aligned to the bottom edge of the tile.
 *
 * @property TILE_VERTICAL_ALIGN_BOTTOM
 * @static
 */
TiledLayout.TILE_VERTICAL_ALIGN_BOTTOM = 'bottom';

/**
 * The item will be resized to fit the height of the tile.
 *
 * @property TILE_VERTICAL_ALIGN_JUSTIFY
 * @static
 */
TiledLayout.TILE_VERTICAL_ALIGN_JUSTIFY = 'justify';

/**
 * If an item width is smaller than the width of a tile, the item will
 * be aligned to the left edge of the tile.
 *
 * @property TILE_HORIZONTAL_ALIGN_LEFT
 * @static
 */
TiledLayout.TILE_HORIZONTAL_ALIGN_LEFT = 'left';

/**
 * If an item width is smaller than the width of a tile, the item will
 * be aligned to the center of the tile.
 *
 * @property TILE_HORIZONTAL_ALIGN_CENTER
 * @static
 */
TiledLayout.TILE_HORIZONTAL_ALIGN_CENTER = 'center';

/**
 * If an item width is smaller than the width of a tile, the item will
 * be aligned to the right edge of the tile.
 *
 * @property TILE_HORIZONTAL_ALIGN_RIGHT
 * @static
 */
TiledLayout.TILE_HORIZONTAL_ALIGN_RIGHT = 'right';

/**
 * The item will be resized to fit the width of the tile.
 *
 * @property TILE_HORIZONTAL_ALIGN_JUSTIFY
 * @static
 */
TiledLayout.TILE_HORIZONTAL_ALIGN_JUSTIFY = 'justify';

/**
 * The items will be positioned in pages horizontally from left to right.
 *
 * @property PAGING_HORIZONTAL
 * @static
 */
TiledLayout.PAGING_HORIZONTAL = 'horizontal';

/**
 * The items will be positioned in pages vertically from top to bottom.
 *
 * @property PAGING_VERTICAL
 * @static
 */
TiledLayout.PAGING_VERTICAL = 'vertical';



/**
 * calculate layout for container
 */
TiledLayout.prototype.layoutContainer = function(container) {
    var dimensions = itemDimensions(container);
    return this.layout(container.children, dimensions[0], dimensions[1]);
};


/**
 * Positions (and possibly resizes) the supplied items.
 *
 * @method layout
 * @param items items that will be layouted
 * @param maxWidth
 * @param maxHeight
 */
TiledLayout.prototype.layout = function (items, maxWidth, maxHeight) {
    var _rows = this._orientation === TiledLayout.ORIENTATION_ROWS;
    if(items.length === 0) {
        return [0, 0];
    }

    maxWidth = maxWidth || NaN;
    maxHeight = maxHeight || NaN;

    // width/height the current layout takes
    var width = 0;
    var height = 0;

    var i, item;
    var tileWidth = 0;
    var tileHeight = 0;

    var dimensions;
    // get size for tiles by saving the highest/widest tile.
    for(i = 0; i < items.length; i++) {
        item = items[i];
        if(!item) {
            continue;
        }

        dimensions = itemDimensions(item);
        tileWidth = Math.max(tileWidth, dimensions[0]);
        tileHeight = Math.max(tileHeight, dimensions[1]);
    }

    // make tiles square
    if (this._useSquareTiles) {
        if (tileWidth > tileHeight) {
            tileHeight = tileWidth;
        } else if (tileHeight > tileWidth) {
            tileWidth = tileHeight;
        }
    }

    // calculate tiles needed (and their width/height)
    var availableWidth = NaN;
    var availableHeight = NaN;

    var horizontalTileCount = _rows ? items.length : 1;

    if(!isNaN(maxWidth)) {
        availableWidth = maxWidth;
        horizontalTileCount = (maxWidth -
            this._paddingLeft - this._paddingRight +
            this._horizontalGap) / (tileWidth + this._horizontalGap);
    }
    horizontalTileCount = Math.floor(Math.max(horizontalTileCount, 1));

    var verticalTileCount = _rows ? 1 : items.length;
    if(!isNaN(maxHeight)) {
        availableHeight = maxHeight;
        verticalTileCount = (maxHeight -
            this._paddingTop - this._paddingBottom +
            this._verticalGap) / (tileHeight + this._verticalGap);
    }
    verticalTileCount = Math.floor(Math.max(verticalTileCount, 1));

    var startX = this._paddingLeft;
    var startY = this._paddingTop;

    var perPage = horizontalTileCount * verticalTileCount;
    var pageIndex = 0;
    var nextPageStartIndex = perPage;
    var pageStart = _rows ? startX : startY;
    var positionX = startX;
    var positionY = startY;
    var itemIndex = 0;
    for (i = 0; i < items.length; i++) {
        item = items[i];
        if (_rows) {
            if(itemIndex !== 0 && itemIndex % horizontalTileCount === 0)
            {
                positionX = pageStart;
                positionY += tileHeight + this._verticalGap;
            }
        } else { // columns
            if(itemIndex !== 0 && i % verticalTileCount === 0)
            {
                positionX += tileWidth + this._horizontalGap;
                positionY = pageStart;
            }
        }
        if(itemIndex === nextPageStartIndex) {
            pageIndex++;
            nextPageStartIndex += perPage;

            //we can use availableWidth and availableHeight here without
            //checking if they're NaN because we will never reach a
            //new page without them already being calculated.
            if (_rows) {
                if(this._paging === TiledLayout.PAGING_HORIZONTAL)
                {
                    positionX = pageStart === startX + availableWidth * pageIndex;
                    positionY = startY;
                } else if(this._paging === TiledLayout.PAGING_VERTICAL) {
                    positionY = startY + availableHeight * pageIndex;
                }
            } else { // columns
                if(this._paging === TiledLayout.PAGING_HORIZONTAL) {
                    positionX = startX + availableWidth * pageIndex;
                } else if(this._paging === TiledLayout.PAGING_VERTICAL) {
                    positionX = startX;
                    positionY = pageStart = startY + availableHeight * pageIndex;
                }
            }
        }
        if(item) {
            switch(this._tileHorizontalAlign) {
                case TiledLayout.TILE_HORIZONTAL_ALIGN_JUSTIFY:
                    item.x = positionX;
                    item.width = tileWidth;
                    break;
                case TiledLayout.TILE_HORIZONTAL_ALIGN_LEFT:
                    item.x = positionX;
                    break;
                case TiledLayout.TILE_HORIZONTAL_ALIGN_RIGHT:
                    item.x = positionX + tileWidth - item.width;
                    break;
                default: //center or unknown
                    item.x = positionX + (tileWidth - item.width) / 2;
            }
            switch(this._tileVerticalAlign) {
                case TiledLayout.TILE_VERTICAL_ALIGN_JUSTIFY:
                    item.y = positionY;
                    item.height = tileHeight;
                    break;
                case TiledLayout.TILE_VERTICAL_ALIGN_TOP:
                    item.y = positionY;
                    break;
                case TiledLayout.TILE_VERTICAL_ALIGN_BOTTOM:
                    item.y = positionY + tileHeight - item.height;
                    break;
                default: //middle or unknown
                    item.y = positionY + (tileHeight - item.height) / 2;
            }

            // if the item has a layout and children, layout the children
            if (this.layoutChildren && item.children &&
                item.layout && item.layout.layout) {
                dimensions = itemDimensions(item);
                item.layout.layout(item.children, dimensions[0], dimensions[1]);
            }
        }
        if (_rows) {
            positionX += tileWidth + this._horizontalGap;
        } else { // columns
            positionY += tileHeight + this._verticalGap;
        }
        itemIndex++;
    }

    this._needUpdate = false;
    return [width, height];
};

/**
 * use same width and height for the tiles (calculated by biggest square)
 *
 * @property useSquareTiles
 * @type Boolean
 */
Object.defineProperty(TiledLayout.prototype, 'useSquareTiles', {
    set: function(useSquareTiles) {
        this._useSquareTiles = useSquareTiles;
        this._needUpdate = true;
    },
    get: function() {
        return this._useSquareTiles;
    }
});


/***/ }),
/* 13 */
/***/ (function(module, exports) {

module.exports = function (item) {
    var itemWidth = 0, itemHeight = 0;

    // we prefere pixel positions over calculate ones, so we try to
    // access the underscore values first.
    if (!isNaN(item._height)) {
        itemHeight = item._height;
    } else if (!isNaN(item.height)) {
        itemHeight = item.height;
    }

    if (!isNaN(item._width)) {
        itemWidth = item._width;
    } else if (!isNaN(item.width)) {
        itemWidth = item.width;
    }

    return [itemWidth, itemHeight];
};


/***/ }),
/* 14 */
/***/ (function(module, exports, __webpack_require__) {

var Control = __webpack_require__(2);

/**
 * The LayoutGroup allows you to add PIXI.js children that will be positioned
 *
 * @class LayoutGroup
 * @extends GOWN.Layout
 * @memberof GOWN
 * @constructor
 */
function LayoutGroup(layout, maxWidth, maxHeight) {
    this.layout = layout;
    this.percentWidth = this.percentWidth ;
    this.percentHeight = this.percentHeight;
    this.maxWidth = maxWidth || Infinity;
    this.maxHeight = maxHeight || Infinity;
    Control.call(this);
    this._needUpdate = true;
    this.resizable = true;
    this.on('resize', this.onResize, this);
}

LayoutGroup.prototype = Object.create( Control.prototype );
LayoutGroup.prototype.constructor = LayoutGroup;
module.exports = LayoutGroup;

/**
 * update before draw call (position label)
 *
 * (called from Control.prototype.updateTransform every frame)
 *
 * @method redraw
 */
LayoutGroup.prototype.redraw = function() {
    var dimensionChanged = false;
    if (this._width && this.maxWidth !== this._width) {
        this._width = Math.min(this._width, this.maxWidth);
        dimensionChanged = true;
    }
    if (this._height && this.maxHeight !== this._height) {
        this._height = Math.min(this._height, this.maxHeight);
        dimensionChanged = true;
    }
    if (this.layout &&
        (this._needUpdate || dimensionChanged || this.layout.needUpdate)) {
        this.layout.layoutContainer(this);
        this._needUpdate = false;
    }
};

LayoutGroup.prototype.onResize = function() {
    this._needUpdate = true;
};

/* istanbul ignore next */
LayoutGroup.prototype.addChild = function(child) {
    var re = Control.prototype.addChild.call(this, child);
    this._needUpdate = true;
    return re;
};

/* istanbul ignore next */
LayoutGroup.prototype.addChildAt = function(child, pos) {
    var re = Control.prototype.addChildAt.call(this, child, pos);
    this._needUpdate = true;
    return re;
};

/**
 * add some space between children
 *
 * @param space {Number}
 */
LayoutGroup.prototype.addSpacer = function(space) {
    var spacer = new Control();
    spacer.width = spacer.height = space;
    this.addChild(spacer);
};

/**
 * Indicates if the given child is inside the viewport (only used for scrolling)
 *
 * @method childIsRenderAble
 * @type boolean
 * @param child one child with set coordinates and dimensions
 * @param x X-position on the scroll-container
 * @param y Y-position on the scroll-container
 * @param width width of the viewport
 * @param height height of the viewport
 */
LayoutGroup.prototype.childIsRenderAble = function(child, x, y, width, height) {
    return child.x < width + x &&
        child.y < height + y &&
        child.x > x - child.width &&
        child.y > y - child.height;
};


/**
 * Update renderable (culling of non visible objects)
 *
 * @method updateRenderable
 * @param x X-position on the scroll-container
 * @param y Y-position on the scroll-container
 * @param width width of the viewport
 * @param height height of the viewport
 */
LayoutGroup.prototype.updateRenderable = function(x, y, width, height) {
    for(var i=0, j=this.children.length; i<j; i++) {
        var child = this.children[i];
        child.renderable = this.childIsRenderAble(child, x, y, width, height);
    }
};


/**
 * The width of the group, will get the position and the width of the right child.
 *
 * @property width
 * @type Number
 */
Object.defineProperty(LayoutGroup.prototype, 'width', {
    set: function(width) {
        this._width = width;
    },
    get: function() {
        if (this._width > 0) {
            return this._width;
        }
        var width = 0;
        if (this.children) {
            for (var i = 0; i < this.children.length; i++) {
                var child = this.getChildAt(i);
                width = Math.max(width, child.x+child.width);
            }
        }
        return width;
    }
});

/**
 * The height of the group, will get the position and the height of the bottom child.
 *
 * @property width
 * @type Number
 */
Object.defineProperty(LayoutGroup.prototype, 'height', {
    set: function(height) {
        this._height = height;
    },
    get: function() {
        if (this._height > 0) {
            return this._height;
        }
        var height = 0;
        if (this.children) {
            for (var i = 0; i < this.children.length; i++) {
                var child = this.getChildAt(i);
                height = Math.max(height, child.y+child.height);
            }
        }
        return height;
    }
});


/***/ }),
/* 15 */
/***/ (function(module, exports, __webpack_require__) {

var Scroller = __webpack_require__(9);
var ListCollection = __webpack_require__(20);
var LayoutGroup = __webpack_require__(14);
var DefaultListItemRenderer = __webpack_require__(19);

/**
 * The basic list
 *
 * @class List
 * @extends GOWN.List
 * @memberof GOWN
 * @constructor
 */
function List(theme) {
    Scroller.call(this, theme);
    this.skinName = this.skinName || List.SKIN_NAME;

    // Determines if items in the list may be selected.
    this._selectable = true;

    // The index of the currently selected item.
    this._selectedIndex = -1;

    // If true multiple items may be selected at a time.
    this._allowMultipleSelection = false;

    // The indices of the currently selected items.
    this._selectedIndices = [];

    this._itemRenderer = [];
    this._itemChangeHandler = this.itemChangeHandler.bind(this);
    this._itemRendererChangeHandler = this.itemRendererChangeHandler.bind(this);

    // create new instance of the item renderer
    this._itemRendererFactory = this._itemRendererFactory || this._defaultItemRendererFactory;

    // The collection of data displayed by the list.

    /**
     * properties that will be passed down to every item
     * renderer when the list validates.
     */
    this._itemRendererProperties = {};

    // TODO: itemRendererStyleName (?)

    // initialize
    if (!this.viewPort) {

        // We do not implement ListDataViewPort from feathers
        // (most of what it does is implemented in List directly to
        //  manage the viewport)
        // and instead use the normal LayoutGroup (less abstraction, less code)
        this.viewPort = new LayoutGroup();
    }
    this.layoutChanged = true;
}

List.prototype = Object.create( Scroller.prototype );
List.prototype.constructor = List;
module.exports = List;

// name of skin that will be applied
List.SKIN_NAME = 'list';

/**
 * Dispatched when the selected item changes.
 */
List.CHANGE = 'change';


/**
 * A function called that is expected to return a new item renderer
 */
List.prototype._defaultItemRendererFactory = function(theme) {
    return new DefaultListItemRenderer(theme);
};

List.prototype.itemChangeHandler = function() {
    // this code is executed when new data is added or removed
    // to the dataProvider
    // TODO: test code so it will handle if item is removed
    // deselect removed items
    var index = this._dataProvider.data.length;
    if (this._selectedIndex >= index) {
        this._selectedIndex = -1;
    }
    var indexCount = this._selectedIndices.length;
    for (var i = 0; i < indexCount; i++) {
        var currentIndex = this._selectedIndices[i];
        if (currentIndex >= index) {
            this._selectedIndices.splice(i, 1);
        }
    }
    // force redraw
    this.dataInvalid = true;
};

/**
 * select one of the item
 */
List.prototype.selectItem = function(item) {
    this.selectedIndex = this._dataProvider.data.indexOf(item);
};


// performance increase to avoid using call.. (10x faster)
List.prototype.scrollerRedraw = Scroller.prototype.redraw;
/**
 * update before draw call
 *
 * @method redraw
 */
List.prototype.redraw = function() {
    var basicsInvalid = this.dataInvalid;
    if (basicsInvalid) {
        this.refreshRenderers();
    }
    this.scrollerRedraw();

    if (!this.layout) {
        var layout = new GOWN.layout.VerticalLayout();
        layout.padding = 0;
        layout.gap = 0;
        layout.horizontalAlign = GOWN.layout.VerticalLayout.HORIZONTAL_ALIGN_JUSTIFY;
        layout.verticalAlign = GOWN.layout.VerticalLayout.VERTICAL_ALIGN_TOP;
        this.layout = layout;
    }
};

List.prototype.refreshRenderers = function () {
    //TODO: update only new renderer
    //      see ListDataViewPort --> refreshInactieRenderers
    this._itemRenderer.length = 0;
    if (this._dataProvider && this.viewPort) {
        this.viewPort.removeChildren();
        for (var i = 0; i < this._dataProvider.length; i++) {
            var item = this._dataProvider.getItemAt(i);
            var itemRenderer = this._itemRendererFactory(this.theme);

            if (this._itemRendererProperties) {
                itemRenderer.labelField = this._itemRendererProperties.labelField;
            }

            itemRenderer.on('change', this._itemRendererChangeHandler);
            itemRenderer.data = item;
            this._itemRenderer.push(itemRenderer);
            this.viewPort.addChild(itemRenderer);
        }
    }

    this.dataInvalid = false;
};

/**
 * item catch/forward renderer change event
 * this is thrown when the state of the itemRenderer Changes
 * (e.g. from unselected to selected), not when the data changes
 */
List.prototype.itemRendererChangeHandler = function(itemRenderer, value) {
    // TODO: update selected item
    var i;
    this._selectedIndices.length = 0;

    if (!this.allowMultipleSelection) {
        for (i = 0; i < this._itemRenderer.length; i++) {
            if (this._itemRenderer[i] !== itemRenderer && value === true) {
                this._itemRenderer[i].selected = false;
            }
        }
        if (value === true) {
            this._selectedIndices = [this._itemRenderer.indexOf(itemRenderer)];
        }
    } else {
        for (i = 0; i < this._itemRenderer.length; i++) {
            if (this._itemRenderer[i].selected === true) {
                this._selectedIndices.push(i);
            }
        }
    }

    this.emit(List.CHANGE, itemRenderer, value);
};

/**
 * set layout and pass eventlistener to it
 *
 * @property layout
 * @type LayoutAlignment
 */
Object.defineProperty(List.prototype, 'layout', {
    set: function(layout) {
        if (this._layout === layout) {
            return;
        }
        if (this.viewPort) {
            // this is different from feathers - there the viewport does not
            // know the layout (feathers uses ListDataViewPort, not LayoutGroup
            // as viewPort for List)
            this.viewPort.layout = layout;
        }
        // TODO: this.invalidate(INVALIDATION_FLAG_LAYOUT);
    },
    get: function() {
        return this._layout;
    }
});

/**
 * set item renderer properties (e.g. labelField) and update all itemRenderer
 *
 * @property itemRendererProperties
 * @type LayoutAlignment
 */
Object.defineProperty(List.prototype, 'itemRendererProperties', {
    set: function(itemRendererProperties) {
        this._itemRendererProperties = itemRendererProperties;
        this.dataInvalid = true;
    },
    get: function() {
        return this._itemRendererProperties;
    }
});


/**
 * set item renderer factory (for custom item Renderer)
 *
 * @property itemRendererFactory
 * @type LayoutAlignment
 */
Object.defineProperty(List.prototype, 'itemRendererFactory', {
    set: function(itemRendererFactory) {
        this._itemRendererFactory = itemRendererFactory;
        this.dataInvalid = true;
    },
    get: function() {
        return this._itemRendererFactory;
    }
});

/**
 * allow/disallow multiple selection
 * if selection has been disallowed, deselect all but one.
 *
 * @property allowMultipleSelection
 * @type Boolean
 */
 Object.defineProperty(List.prototype, 'allowMultipleSelection', {
     set: function(allowMultipleSelection) {
         if (this._allowMultipleSelection === allowMultipleSelection) {
             return;
         }
         this._allowMultipleSelection = allowMultipleSelection;

         if (!this._allowMultipleSelection && this._selectedIndices) {
             // only last index is selected
             this._selectedIndices = [this._selectedIndices.pop()];
         }
         //TODO: this.refreshSelection();
     },
     get: function() {
         return this._allowMultipleSelection;
     }
 });


Object.defineProperty(List.prototype, 'selectedIndex', {
    set: function(selectedIndex) {
        this._selectedIndex = selectedIndex;
        // force redraw
        this.dataInvalid = true;
    },
    get: function() {
        return this._selectedIndex;
    }
});

/**
 * dataProvider for list
 * the dataProvider is a sturcture thats provides the data.
 * in its simplest form it is a array containing the data
 *
 * @property dataProvider
 * @type Array
 */
Object.defineProperty(List.prototype, 'dataProvider', {
    set: function(dataProvider) {
        if (this._dataProvider === dataProvider) {
            return;
        }
        if (!(dataProvider instanceof ListCollection || dataProvider === null)) {
            throw new Error('the dataProvider has to be a GOWN.ListCollection');
        }

        if (this._dataProvider) {
            this._dataProvider.off(ListCollection.CHANGED, this._itemChangeHandler);
        }
        this._dataProvider = dataProvider;

        //reset the scroll position because this is a drastic change and
        //the data is probably completely different
        this.horizontalScrollPosition = 0;
        this.verticalScrollPosition = 0;

        if (this._dataProvider) {
            this._dataProvider.on(ListCollection.CHANGED, this._itemChangeHandler);
        }

        this.selectedIndex = -1;
        this.dataInvalid = true;
    },
    get: function() {
        return this._dataProvider;
    }
});

// TODO: selectedItem


/***/ }),
/* 16 */
/***/ (function(module, exports, __webpack_require__) {

var Scrollable = __webpack_require__(6);

// TODO: decrement/increment Button
// TODO: thumbFactory?
// TODO: this.showButtons

/**
 * scroll bar with thumb
 * hosting some Viewport (e.g. a ScrollContainer or a Texture)
 *
 * @class ScrollBar
 * @extends GOWN.Scrollable
 * @memberof GOWN
 * @constructor
 */
function ScrollBar(direction, theme) {
    this.skinName = this.skinName || ScrollBar.SKIN_NAME;

    // this.viewPort = container;

    this.direction = direction === undefined ?
        Scrollable.HORIZONTAL : direction;

    // if (container) {
    //     // move thumb when viewPort moves
    //     container[this.direction + '_bar'] = this;
    // }
    Scrollable.call(this, theme);
}

ScrollBar.prototype = Object.create( Scrollable.prototype );
ScrollBar.prototype.constructor = ScrollBar;
module.exports = ScrollBar;

ScrollBar.prototype.minThumbWidth = 20;
ScrollBar.prototype.minThumbHeight = 20;

ScrollBar.SKIN_NAME = 'scroll_bar';

ScrollBar.prototype.scrollableredraw = Scrollable.prototype.redraw;
/**
 * recalculate scroll thumb width/height
 * @method redraw
 */
ScrollBar.prototype.redraw = function() {
    if (this.invalidTrack) {
        if (this.container && this.container.viewPort && this.thumb) {
            if (this.direction === Scrollable.HORIZONTAL) {
                this.thumb.width = Math.max(this.minThumbWidth,
                    this.container.width /
                    (this.container.viewPort.width / this.container.width));
            } else {
                this.thumb.height = Math.max(this.minThumbHeight,
                    this.container.height /
                    (this.container.viewPort.height / this.container.height));
            }
        }
        this.scrollableredraw(this);
    }
};

/**
 * thumb has been moved - scroll content to position
 * @param x x-position to scroll to (ignored when vertical)
 * @param y y-position to scroll to (ignored when horizontal)
 * @method thumbMoved
 */
ScrollBar.prototype.thumbMoved = function(x, y) {
    if (this.container && this.container.viewPort) {
        if (this._direction === Scrollable.HORIZONTAL) {
            this.container._scrollContent(
                -(this.container.viewPort.width - this.container.width) *
                    (x / (this.container.width - this.thumb.width)),
                0);
        } else if (this._direction === Scrollable.VERTICAL) {
            this.container._scrollContent(
                0,
                -(this.container.viewPort.height - this.container.height) *
                    (y / (this.container.height - this.thumb.height)));
        }
    }
};

/**
 * Determines if the scroll bar's thumb can be dragged horizontally or
 * vertically.
 *
 * @property direction
 * @type String
 */
Object.defineProperty(ScrollBar.prototype, 'direction', {
    get: function() {
        return this._direction;
    },
    set: function(direction) {
        this._direction = direction;
        this.invalid = true;
    }
});

/**
 * value of the scrollbar
 * TODO: put in Scrollable
 *
 * @property value
 * @type Number
 */
Object.defineProperty(ScrollBar.prototype, 'value', {
    get: function() {
        return this._value;
    },
    set: function(value) {
        this._value = value;
    }
});


/***/ }),
/* 17 */
/***/ (function(module, exports, __webpack_require__) {

var Button = __webpack_require__(4);

/**
 * thumb button that can be moved on the scrollbar
 *
 * @class ScrollThumb
 * @extends GOWN.Button
 * @memberof GOWN
 * @constructor
 */
function ScrollThumb(scrollable, theme, skinName) {
    this.scrollable = scrollable;
    var defaultSkin = ScrollThumb.SKIN_NAME;
    if (!theme.thumbSkin) {
        defaultSkin = Button.SKIN_NAME;
    }
    this.skinName = skinName || defaultSkin;
    if (theme.thumbSkin) {
        this._validStates = ScrollThumb.THUMB_STATES;
    }
    if (theme.thumbWidth) {
        this.width = theme.thumbWidth;
    }
    if (theme.thumbHeight) {
        this.height = theme.thumbHeight;
    }
    Button.call(this, theme, this.skinName);
    this.invalidTrack = true;

    this.on('touchmove', this.handleMove, this);
    this.on('mousemove', this.handleMove, this);

    /* jshint unused: false */
    this.on('touchdown', this.handleDown, this);
    this.on('mousedown', this.handleDown, this);
    /* jshint unused: false */

    this.on('mouseup', this.handleUp, this);
    this.on('touchend', this.handleUp, this);
    this.on('touchendoutside', this.handleUp, this);
}

ScrollThumb.prototype = Object.create( Button.prototype );
ScrollThumb.prototype.constructor = ScrollThumb;
module.exports = ScrollThumb;


ScrollThumb.SKIN_NAME = 'scroll_thumb';

ScrollThumb.THUMB_STATES = [
    'horizontal_up', 'vertical_up',
    'horizontal_down', 'vertical_down',
    'horizontal_hover', 'vertical_hover'
];

var originalCurrentState = Object.getOwnPropertyDescriptor(Button.prototype, 'currentState');

/**
 * The current state (one of _validStates)
 *
 * @property currentState
 * @type String
 */
Object.defineProperty(ScrollThumb.prototype, 'currentState',{
    set: function(value) {
        if (this.theme.thumbSkin) {
            // use skin including direction instead of default skin
            value = this.scrollable.direction + '_' + value;
        }
        originalCurrentState.set.call(this, value);
    }
});

ScrollThumb.prototype.handleDown = function(mouseData) {
    var local = mouseData.data.getLocalPosition(this.scrollable);
    this.scrollable._start = [local.x, local.y];
    //this.scrollable.handleDown(mouseData);
    mouseData.stopPropagation();
};

ScrollThumb.prototype.handleMove = function (mouseData) {
    this.scrollable.handleMove(mouseData);
};

ScrollThumb.prototype.handleUp = function (mouseData) {
    this.scrollable.handleUp(mouseData);
};

/**
 * show track icon on thumb
 *
 * @method showTrack
 * @param skin
 */
ScrollThumb.prototype.showTrack = function(skin) {
    if (this.skin !== skin) {
        if(this.skin) {
            this.removeChild(this.skin);
        }

        this.addChild(skin);
        this.skin = skin;
    }
    skin.x = Math.floor((this.width - skin.getBounds().width )/ 2);
    skin.y = Math.floor((this.height - skin.getBounds().height )/ 2);
    this.invalidTrack = false;
};

/**
 * redraw the skin
 *
 * @method redraw
 */
ScrollThumb.prototype.redraw = function() {
    if (this.invalidTrack && this.theme.thumbSkin) {
        this.fromSkin(this.scrollable.direction+'_thumb', this.showTrack);
    }
};


/**
 * move the thumb on the scroll bar within its bounds
 *
 * @param x new calculated x position of the thumb
 * @param y new calculated y position of the thumb
 * @returns {boolean} returns true if the position of the thumb has been
 * moved
 * @method move
 */
ScrollThumb.prototype.move = function(x, y) {
    if (this.scrollable.direction === GOWN.Scrollable.HORIZONTAL) {
        if (isNaN(x)) {
            return false;
        }
        x = Math.min(x, this.scrollable.maxWidth());
        x = Math.max(x, 0);
        if (x !== this.x) {
            this.x = x;
            return true;
        }
    } else {
        if (isNaN(y)) {
            return false;
        }
        y = Math.min(y, this.scrollable.maxHeight());
        y = Math.max(y, 0);
        if (y !== this.y) {
            this.y = y;
            return true;
        }
    }
    return false;
};


/***/ }),
/* 18 */
/***/ (function(module, exports, __webpack_require__) {

var InputControl = __webpack_require__(5),
    InputWrapper = __webpack_require__(23),
    position = __webpack_require__(28);
/**
 * The basic Text Input - based on PIXI.Input Input by Sebastian Nette,
 * see https://github.com/SebastianNette/PIXI.Input
 *
 * @class TextInput
 * @extends GOWN.InputControl
 * @memberof GOWN
 * @param text editable text shown in input
 * @param theme default theme
 * @constructor
 */
function TextInput(theme, skinName) {
    // show and load background image as skin (exploiting skin states)
    this.skinName = skinName || TextInput.SKIN_NAME;
    this._validStates = this._validStates || InputControl.stateNames;

    InputControl.call(this, theme);
}

TextInput.prototype = Object.create(InputControl.prototype);
TextInput.prototype.constructor = TextInput;
module.exports = TextInput;

// name of skin
TextInput.SKIN_NAME = 'text_input';

/*
 * set display as password
 */
Object.defineProperty(TextInput.prototype, 'displayAsPassword', {
    get: function () {
        return this._displayAsPassword;
    },
    set: function (displayAsPassword) {
        this._displayAsPassword = displayAsPassword;
        this.setText(this._origText);
    }
});


TextInput.prototype.getLines = function() {
    return [this.text];
};

TextInput.prototype.inputControlSetText = InputControl.prototype.setText;
TextInput.prototype.setText = function(text) {
    if (this._displayAsPassword) {
        text = text.replace(/./gi, '*');
    }
    var hasText = this.pixiText !== undefined;
    this.inputControlSetText(text);
    if (!hasText && this.height > 0) {
        position.centerVertical(this.pixiText);
        // set cursor to start position
        if (this.cursor) {
            this.cursor.y = this.pixiText.y;
        }
    }
};

TextInput.prototype.updateSelectionBg = function() {
    var start = this.selection[0],
        end = this.selection[1];

    this.selectionBg.clear();
    if (start !== end) {
        start = this.textWidth(this.text.substring(0, start));
        end = this.textWidth(this.text.substring(0, end));
        this.selectionBg.beginFill(0x0080ff);
        this.selectionBg.drawRect(start, 0, end - start, this.pixiText.height);
        this.selectionBg.x = this.pixiText.x;
        this.selectionBg.y = this.pixiText.y;
    }
};


// TODO: autoSizeIfNeeded


/***/ }),
/* 19 */
/***/ (function(module, exports, __webpack_require__) {

var ToggleButton = __webpack_require__(0);
var Button = __webpack_require__(4);

function DefaultListItemRenderer(theme) {
    //this._skinName = DefaultListItemRenderer.SKIN_NAME;
    ToggleButton.call(this, theme);

    /**
     * A key in the item data that will be shown as label for the item.
     * e.g. 'text' for item.text.
     * will be ignored if labelFunction is set.
     *
     * the item will be shown directly (using toString) if
     * labelField and labelFunction are not set.
     *
     * @default 'text'
     */
    this.labelField = 'text';

    /**
	 * A function used to generate label text for a specific item. If this
	 * function is not null, then the <code>labelField</code> will be
	 * ignored.
	 *
	 * <p>In the following example, the label function is customized:</p>
	 * renderer.labelFunction = function( item ) {
	 *    return item.firstName + " " + item.lastName;
	 * };</listing>
	 *
	 * @default null
	 *
	 * @see #labelField
	 */
    this.labelFunction = null;

    this._data = null;
    this.dataInvalid = false;

    // TODO: use min/max and/or default values instead, because percentages
    // have higher priority, so this forces the user to remove the percentage
    // before he can set pixel values.
    this.percentWidth = this.percentHeight = 100;
}

DefaultListItemRenderer.prototype = Object.create( ToggleButton.prototype );
DefaultListItemRenderer.prototype.constructor = DefaultListItemRenderer;
module.exports = DefaultListItemRenderer;

// performance increase to avoid using call.. (10x faster)
DefaultListItemRenderer.prototype.redrawButton = Button.prototype.redraw;
/**
 * update before draw call update button text
 *
 * @method redraw
 */
DefaultListItemRenderer.prototype.redraw = function() {
    if (this.dataInvalid) {
        this.commitData();
    }
    this.redrawButton();
};

Object.defineProperty(DefaultListItemRenderer.prototype, 'data', {
    set: function(data) {
        this._data = data;
        this.dataInvalid = true;
    },
    get: function() {
        return this._data;
    }
});

/**
 * Updates the renderer to display the item's data. Override this
 * function to pass data to sub-components and react to data changes.
 *
 * <p>Don't forget to handle the case where the data is <code>null</code>.</p>
 *
 * @method commitData
 */
DefaultListItemRenderer.prototype.commitData = function() {
    if(this._data) {
        this.label = this.itemToLabel(this._data);
    }
    this.dataInvalid = false;
};

/**
 * Using <code>labelField</code> and <code>labelFunction</code>,
 * generates a label from the item.
 *
 * <p>All of the label fields and functions, ordered by priority:</p>
 * <ol>
 *     <li><code>labelFunction</code></li>
 *     <li><code>labelField</code></li>
 * </ol>
 *
 * @method itemToLabel
 */
DefaultListItemRenderer.prototype.itemToLabel = function(item) {
	if (this.labelFunction) {
		return this.labelFunction(item).toString();
	}
	else if (this.labelField && item && item.hasOwnProperty(this.labelField)) {
		return item[this.labelField].toString();
	}
	else if(item) {
		return item.toString();
	}
	return '';
};


/***/ }),
/* 20 */
/***/ (function(module, exports, __webpack_require__) {

var EventEmitter = __webpack_require__(3);

/**
 * used to handle data manipulation (emit events when data changes so for
 *  example a List showing it can be updated and the user does not need to
 *  call a special update function every time he adds/removes data from the
 *  ListCollection.
 * use the ListCollection functions to manipulate the data-array OR modify it
 * using the default array-functions and dispatch the CHANGED-Event yourself.
 *
 * @class ListCollection
 * @extends GOWN.ListCollection
 * @memberof GOWN
 * @constructor
 */
function ListCollection(data) {
    if (!data) {
        data = [];
    }
    this.data = data;
}
ListCollection.prototype = Object.create( EventEmitter.prototype );
ListCollection.prototype.constructor = ListCollection;
module.exports = ListCollection;

ListCollection.CHANGED = 'changed';

ListCollection.RESET = 'reset';
ListCollection.REMOVE_ITEM = 'removeItem';
ListCollection.REPLACE_ITEM = 'replaceItem';
ListCollection.ADD_ITEM = 'addItem';

/**
 * The data source for this collection. Has to be an array.
 *
 * @property data
 * @type Object
 */
Object.defineProperty(ListCollection.prototype, 'data', {
    set: function(data) {
        this._data = data;
        this.emit(ListCollection.CHANGED);
    },
    get: function() {
        return this._data;
    }
});

Object.defineProperty(ListCollection.prototype, 'length', {
    get: function() {
        if (!this.data) {
            return 0;
        }
        return this._data.length;
    }
});

ListCollection.prototype.getItemAt = function(index) {
    return this._data[index];
};

ListCollection.prototype.getItemIndex = function(item) {
    return this._data.indexOf(item);
};

/**
 * add new item between index and index+1
 */
ListCollection.prototype.addItemAt = function(item, index) {
    this._data.splice(index, 0, item);
    this.emit(ListCollection.CHANGE, item);
    this.emit(ListCollection.ADD_ITEM, item, index);
};

/**
 * Removes the item at the specified index from the collection and
 * returns it.
 */
ListCollection.prototype.removeItemAt = function (index) {
    var item = this._data.splice(index, 1);
    this.emit(ListCollection.CHANGE, item);
    this.emit(ListCollection.REMOVE_ITEM, item, index);
    return item;
};

ListCollection.prototype.removeItem = function (item) {
    var index = this.getItemIndex(item);
    if (index >= 0) {
		this.removeItemAt(index);
	}
};


ListCollection.prototype.removeAll = function (item) {
    if (this._data.length === 0) {
        return;
    }
    this._data.length = 0;
    this.emit(ListCollection.CHANGE, item);
    this.emit(ListCollection.RESET);
};

ListCollection.prototype.setItemAt = function (item, index) {
    this._data[index] = item;
    this.emit(ListCollection.CHANGE, item);
    this.emit(ListCollection.REPLACE_ITEM, index, item);
};

ListCollection.prototype.push = function (item) {
    this._data.push(item);
    this.emit(ListCollection.CHANGE, item);
    this.emit(ListCollection.ADD_ITEM, item, this._data.length-1);
};

ListCollection.prototype.pop = function () {
    var item = this._data.pop();
    this.emit(ListCollection.CHANGE, item);
    this.emit(ListCollection.REMOVE_ITEM, item, this._data.length);
};

ListCollection.prototype.unshift = function (item) {
    this.addItemAt(item, 0);
};

ListCollection.prototype.shift = function () {
    this.removeItemAt(0);
};

ListCollection.prototype.contains = function (item) {
    return this.getItemIndex(item) >= 0;
};


/***/ }),
/* 21 */
/***/ (function(module, exports, __webpack_require__) {

var ScaleContainer = __webpack_require__(24);
var ThemeFont = __webpack_require__(22);
var EventEmitter = __webpack_require__(3);

/**
 * basic theming/skinning.
 *
 * @class Theme
 * @memberof GOWN
 * @constructor
 */
function Theme(global) {
    EventEmitter.call(this);

    // at its core a theme is just a dict that holds a collection of skins.
    // every skin is a function that returns a renderable item (e.g. a texture)
    this._skins = {};

    // default global font for all labels (e.g. button label)
    if (this.textStyle) {
        this.textStyle.clone();
    } else {
        this.textStyle = new ThemeFont();
    }

    if (global === true || global === undefined) {
        GOWN.theme = this;
    }
    this.textureCache = null;
    // own skin for scroll/slider track
    // (uses the default button skin otherwise)
    this.thumbSkin = true;

    // desktop themes have a hover skin if the mouse moves over the button
    this.hoverSkin = true;
}

Theme.prototype = Object.create( EventEmitter.prototype );
Theme.prototype.constructor = Theme;
module.exports = Theme;

// skin has changed
Theme.SKIN_CHANGED = 'skin_changed';

// theme texture loaded
Theme.LOADED = 'loaded';

// theme texture has been loaded and all controls have an assigned skin
Theme.COMPLETE = 'complete';

/**
 * Set skin for ui component
 *
 * @method setSkin
 * @param comp ui-component that we want to skin, e.g. "button" {String}
 * @param id id for the skin (e.g. state when the skinning function will be applied {String}
 * @param skin skin-function that will executed once the component gets updated  {String}
 */
Theme.prototype.setSkin = function(comp, id, skin) {
    this._skins[comp] = this._skins[comp] || {};
    this._skins[comp][id] = skin;
    this.emit(Theme.SKIN_CHANGED, comp, this);
};

/**
 * Set up the asset loader and load files
 *
 * @method addImage
 * @param jsonPath {Array}
 */
Theme.prototype.addImage = function(jsonPath) {
    this._jsonPath = jsonPath;
    GOWN.loader.add(jsonPath)
        .once('complete', this.loadComplete.bind(this));
};

/**
 * executed when the image has been loaded (see addImage)
 *
 * @method loadComplete
 */
Theme.prototype.loadComplete = function(loader, resources) {
    this.setCache(resources);
    this.emit(Theme.LOADED, this);
    this.applyTheme();
};


/**
 * set texture cache (normally called when loading is complete)
 *
 * @method loadComplete
 */
Theme.prototype.setCache = function(resources) {
    this.textureCache = resources[this._jsonPath].textures;
};


/**
 * apply theme to controls
 * (normally executed only once after the texture has been loaded)
 *
 * @method applyTheme
 */
Theme.prototype.applyTheme = function() {
    this.emit(Theme.COMPLETE, this);
};

/**
 * Create new Scalable Container
 *
 * @method getScaleContainer
 * @param name id defined in the asset loader {String}
 * @param grid grid defining the inner square of the scalable container {Rectangle}
 * @returns {Function}
 */
Theme.prototype.getScaleContainer = function(name, grid, middleWidth, centerHeight) {
    var scope = this;
    return function() {
        var texture = scope.textureCache[name];
        if(!texture) {
            throw new Error('The frameId "' + name + '" does not exist ' +
            'in the texture cache');
        }
        return new ScaleContainer(texture, grid, middleWidth, centerHeight);

    };
};

/**
 * Create new Sprite from image name
 *
 * @method getImage
 * @param name id defined in the asset loader {String}
 * @returns {Function}
 */
Theme.prototype.getImage = function(name) {
    var scope = this;
    return function() {
        if (scope.textureCache && name in scope.textureCache) {
            return new PIXI.Sprite(scope.textureCache[name]);
        } else {
            // not found - try to load the image.
            return new PIXI.Sprite(PIXI.Texture.fromImage(name));
        }
    };
};

/**
 * Get skin by component and state (or type)
 *
 * @method getSkin
 * @param comp name of the component (e.g. button) {String}
 * @param state (state or type of the skin e.g. "up") {String}
 * @returns {DisplayObject}
 */
Theme.prototype.getSkin = function(comp, state) {
    if (this._skins[comp] && this._skins[comp][state]) {
        return this._skins[comp][state]();
    }
    return null;
};

/**
 * Shortcut to remove the theme from global context
 *
 * @method removeTheme
 */
Theme.removeTheme = function() {
    GOWN.theme = undefined;
};


/***/ }),
/* 22 */
/***/ (function(module, exports) {

var OPTIONS = ['fontSize', 'fontFamily', '_fontSize', '_fontFamily',
               'wordWrap', 'wordWrapWidth', 'lineHeight',
               'fill', 'align', 'stroke', 'strokeThickness',
               'dropShadow', 'dropShadowColor', 'dropShadowAngle',
               'dropShadowDistance', 'padding', 'textBaseline',
               'lineJoin', 'miterLimit'];

/**
 * @class ThemeFont
 * @memberof GOWN
 * @constructor
 */
function ThemeFont(data) {
    for(var key in data) {
        if(OPTIONS.indexOf(key) !== -1) {
            this[key] = data[key];
        }
    }

    this.fill = this.fill || '#000';
    // default font for label (e.g. buttons)
    this._fontFamily = this._fontFamily || 'Arial';
    this._fontSize = this._fontSize || 12;
}

module.exports = ThemeFont;


/**
 * clone ThemeFont instance
 *
 * @method clone
 */
ThemeFont.prototype.clone = function() {
    var re = new ThemeFont();
    for(var key in this) {
        if(OPTIONS.indexOf(key) !== -1) {
            re[key] = this[key];
        }
    }
    re._updateFont();
    return re;
};

/**
 * update font string
 *
 * @method _updateFont
 * @private
 */
ThemeFont.prototype._updateFont = function() {
    this._font = this._fontSize + 'px ' + this._fontFamily;
};

/**
 * instead of setting font using fontFamily and fontSize is encouraged
 *
 * @property font
 * @type String
 */
Object.defineProperty(ThemeFont.prototype, 'font', {
    get: function() {
        return this._font;
    }
});


/**
 * Font Size
 *
 * @property fontSize
 * @type Number
 */
Object.defineProperty(ThemeFont.prototype, 'fontSize', {
    get: function() {
        return this._fontSize;
    },
    set: function(value) {
        this._fontSize = value;
        this._updateFont();
    }
});


/**
 * Font Familiy
 *
 * @property fontFamily
 * @type String
 */
Object.defineProperty(ThemeFont.prototype, 'fontFamily', {
    get: function() {
        return this._fontFamily;
    },
    set: function(value) {
        this._fontFamily = value;
        this._updateFont();
    }
});


/***/ }),
/* 23 */
/***/ (function(module, exports) {

/**
 * Wrapper for DOM Text Input
 *
 * based on PIXI.Input InputObject by Sebastian Nette,
 * see https://github.com/SebastianNette/PIXI.Input
 *
 * @class InputWrapper
 * @memberof GOWN
 * @static
 */
function InputWrapper() {
}
module.exports = InputWrapper;

/**
 * DOM input field.
 * we use one input field for all InputControls
 *
 * @property hiddenInput
 * @type DOMObject
 * @static
 */
InputWrapper.hiddenInput = null;

/**
 * create/return unique input field.
 * @returns {DOMObject}
 */
InputWrapper.createInput = function() {
    if (!InputWrapper.hiddenInput) {
        var input = document.createElement('input');
        input.type = 'text';
        input.tabindex = -1;
        input.style.position = 'fixed';
        input.style.opacity = 0;
        input.style.pointerEvents = 'none';
        input.style.left = '0px';
        input.style.bottom = '0px';
        input.style.left = '-100px';
        input.style.top = '-100px';
        input.style.zIndex = 10;

        // add blur handler
        input.addEventListener('blur', function() {
            if (GOWN.InputControl.currentInput) {
                GOWN.InputControl.currentInput.onMouseUpOutside();
            }
        }, false);

        // on key up
        input.addEventListener('keyup', function() {
            if (GOWN.InputControl.currentInput) {
                if (GOWN.InputControl.currentInput.hasFocus) {
                    GOWN.InputControl.currentInput.onInputChanged();
                }
            }
        });

        document.body.appendChild(input);

        InputWrapper.hiddenInput = input;
    }
    return InputWrapper.hiddenInput;
};

/**
 * key to get text ('value' for default input field)
 * @type {string}
 * @static
 * @private
 */
InputWrapper.textProp = 'value';

/**
 * activate the text input
 */
InputWrapper.focus = function() {
    if (InputWrapper.hiddenInput) {
        InputWrapper.hiddenInput.focus();
    }
};

/**
 * deactivate the text input
 */
InputWrapper.blur = function() {
    if (InputWrapper.hiddenInput) {
        InputWrapper.hiddenInput.blur();
    }
};


/**
 * set selection
 * @returns {DOMObject}
 */
InputWrapper.setSelection = function(start, end) {
    if (InputWrapper.hiddenInput) {
        if(start < end) {
            InputWrapper.hiddenInput.selectionStart = start;
            InputWrapper.hiddenInput.selectionEnd = end;
        } else {
            InputWrapper.hiddenInput.selectionStart = end;
            InputWrapper.hiddenInput.selectionEnd = start;
        }
    } else {
        InputWrapper._selection = [start, end];
    }
};

/**
 * get start and end of selection
 * @returns {Array}
 */
InputWrapper.getSelection = function() {
    if (InputWrapper.hiddenInput) {
        return [
            InputWrapper.hiddenInput.selectionStart,
            InputWrapper.hiddenInput.selectionEnd
        ];
    } else {
        return InputWrapper._selection;
    }
};

/**
 * set cursor position of the hidden input
 */
InputWrapper.setCursorPos = function (pos) {
    if (InputWrapper.hiddenInput) {
        var elem = InputWrapper.hiddenInput;
        if(elem.createTextRange) {
            var range = elem.createTextRange();
            range.move('character', pos);
            range.select();
        }
        else {
            if(elem.selectionStart) {
                elem.focus();
                elem.setSelectionRange(pos, pos);
            }
            else
                elem.focus();
        }
    }
};

/**
 * get text value from hiddenInput
 * @returns {String}
 */
InputWrapper.getText = function() {
    if (InputWrapper.hiddenInput) {
        var textProp = InputWrapper.textProp;
        var txt = InputWrapper.hiddenInput[textProp];
        return txt.replace(/\r/g, '');
    } else {
        return InputWrapper._text;
    }

};

/**
 * set text value to hiddenInput
 * @param {String} text
 */
InputWrapper.setText = function(text) {
    if (InputWrapper.hiddenInput) {
        var textProp = InputWrapper.textProp;
        InputWrapper.hiddenInput[textProp] = text;
    } else {
        InputWrapper._text = text;
    }
};

/**
 * set max. length setting it to 0 will allow unlimited text input
 * @param length
 */
InputWrapper.setMaxLength = function(length) {
    if (InputWrapper.hiddenInput) {
        if (!length || length < 0) {
            InputWrapper.hiddenInput.removeAttribute('maxlength');
        } else {
            InputWrapper.hiddenInput.setAttribute('maxlength', length);
        }
    } else {
        InputWrapper._maxLength = length;
    }
};

/**
 * set the input type of the hidden input
 * @param length
 */
InputWrapper.setType = function(type) {
    if (InputWrapper.hiddenInput) {
        InputWrapper.hiddenInput.type = type;
    } else {
        InputWrapper._type = type;
    }
};

/**
 * get the input type of the hidden input
 * @returns {String}
 */
InputWrapper.getType = function() {
    if (InputWrapper.hiddenInput) {
        return InputWrapper.hiddenInput.type;
    } else {
        return InputWrapper._type;
    }
};


/***/ }),
/* 24 */
/***/ (function(module, exports) {

/**
 * Scale 9 Container.
 * e.g. useful for scalable buttons.
 *
 * @class ScaleContainer
 * @extends PIXI.Container
 * @memberof GOWN
 * @constructor
 * @param texture {Texture}
 * @param rect rectangle with position and dimensions of the center piece. Will be used to calculate positons of all other pieces {PIXI.Rectangle}
 * @middleWidth (optional) alternative width to crop the center piece (only needed if we want to scale the image smaller than the original)
 * @centerHeight (optional) alternative height to crop the center piece (only needed if we want to scale the image smaller than the original)
 */

function ScaleContainer(texture, rect, middleWidth, centerHeight) {
    PIXI.Container.call( this );

    this.rect = rect;
    this.baseTexture = texture.baseTexture;
    this.frame = texture.frame;

    this._width = this.frame.width;
    this._height = this.frame.height;

    // left / middle / right width
    var lw = rect.x;
    var mw = rect.width;
    var rw = this.frame.width - (mw + lw);

    // top / center / bottom height
    var th = rect.y;
    var ch = rect.height;
    var bh = this.frame.height - (ch + th);

    middleWidth = middleWidth || mw;
    centerHeight = centerHeight || ch;

    /**
     * calculated min. width based on tile sizes in pixel without scaling
     * (if middleWidth is not set it is the same as the width of the
     *  texture in the atlas)
     */
    this.minWidth = lw + middleWidth + rw;

    /**
     * calculated min. height based on tile sizes in pixel without scaling
     * (if middleWidth is not set it is the same as the height of the
     *  texture in the atlas)
     */
    this.minHeight = th + centerHeight + bh;

    // top left
    if (lw > 0 && th > 0) {
        this.tl = this._getTexture(0, 0, lw, th);
        this.addChild(this.tl);
    }
    // top middle
    if (mw > 0 && th > 0) {
        this.tm = this._getTexture(lw, 0, middleWidth, th);
        this.addChild(this.tm);
        this.tm.x = lw;
    }
    // top right
    if (rw > 0 && th > 0) {
        this.tr = this._getTexture(lw + mw, 0, rw, th);
        this.addChild(this.tr);
    }

    // center left
    if (lw > 0 && ch > 0) {
        this.cl = this._getTexture(0, th, lw, centerHeight);
        this.addChild(this.cl);
        this.cl.y = th;
    }
    // center middle
    if (mw > 0 && ch > 0) {
        this.cm = this._getTexture(lw, th, middleWidth, centerHeight);
        this.addChild(this.cm);
        this.cm.y = th;
        this.cm.x = lw;
    }
    // center right
    if (rw > 0 && ch > 0) {
        this.cr = this._getTexture(lw + mw, th, rw, centerHeight);
        this.addChild(this.cr);
        this.cr.y = th;
    }

    // bottom left
    if (lw > 0 && bh > 0) {
        this.bl = this._getTexture(0, th + ch, lw, bh);
        this.addChild(this.bl);
    }
    // bottom middle
    if (mw > 0 && bh > 0) {
        this.bm = this._getTexture(lw, th + ch, middleWidth, bh);
        this.addChild(this.bm);
        this.bm.x = lw;
    }
    // bottom right
    if (rw > 0 && bh > 0) {
        this.br = this._getTexture(lw + mw, th + ch, rw, bh);
        this.addChild(this.br);
    }
}

// constructor
ScaleContainer.prototype = Object.create( PIXI.Container.prototype );
ScaleContainer.prototype.constructor = ScaleContainer;
module.exports = ScaleContainer;

/**
 * set scaling width and height
 *
 * @method _updateScales
 * @private
 */
ScaleContainer.prototype._updateScales = function() {
    this._positionTilable();

    var scaleOriginals = this.scaleOriginals = {};

    var scaleOriginal = function(name, elem) {
        if (elem && elem.width && elem.height) {
            scaleOriginals[name] = {
                width: elem.width,
                height: elem.height
            };
        }
    };

    scaleOriginal('tl', this.tl);
    scaleOriginal('tm', this.tm);
    scaleOriginal('tr', this.tr);

    scaleOriginal('cl', this.cl);
    scaleOriginal('cm', this.cm);
    scaleOriginal('cr', this.cr);

    scaleOriginal('bl', this.bl);
    scaleOriginal('bm', this.bm);
    scaleOriginal('br', this.br);
};

/**
 * create a new texture from a base-texture by given dimensions
 *
 * @method _getTexture
 * @private
 */
ScaleContainer.prototype._getTexture = function(x, y, w, h) {
    var frame = new PIXI.Rectangle(this.frame.x+x, this.frame.y+y, w, h);
    var t = new PIXI.Texture(this.baseTexture, frame, frame.clone(), null);
    return new PIXI.Sprite(t);
};

/**
 * The width of the container, setting this will redraw the component.
 *
 * @property width
 * @type Number
 */
Object.defineProperty(ScaleContainer.prototype, 'width', {
    get: function() {
        return this._width;
    },
    set: function(value) {
        if (this._width !== value) {
            if (this.minWidth && this.minWidth > 0 &&
                value < this.minWidth) {
                value = this.minWidth;
            }
            this._width = value;
            this.invalid = true;
            this._updateScales();
        }
    }
});

/**
 * The height of the container, setting this will redraw the component.
 *
 * @property height
 * @type Number
 */
Object.defineProperty(ScaleContainer.prototype, 'height', {
    get: function() {
        return this._height;
    },
    set: function(value) {
        if (this._height !== value) {
            if (this.minHeight && this.minHeight > 0 &&
                value < this.minHeight) {
                value = this.minHeight;
            }
            this._height = value;
            this.invalid = true;
            this._updateScales();
        }
    }
});

/**
 * update before draw call (reposition textures)
 *
 * @method redraw
 */
ScaleContainer.prototype.redraw = function() {
    if (this.invalid) {
        this._positionTilable();
        this.invalid = false;
    }
};

/**
 * recalculate the position of the tiles (every time width/height changes)
 *
 * @method _positionTilable
 * @private
 */
ScaleContainer.prototype._positionTilable = function() {
    // left / middle / right width
    var lw = this.rect.x;
    var mw = this.rect.width;
    var rw = this.frame.width - (mw + lw);

    // top / center / bottom height
    var th = this.rect.y;
    var ch = this.rect.height;
    var bh = this.frame.height - (ch + th);

    var rightX = this._width - rw;
    var bottomY = this._height - bh;
    if (this.cr) {
        this.cr.x = rightX;
    }
    if (this.br) {
        this.br.x = rightX;
        this.br.y = bottomY;
    }
    if (this.tr) {
        this.tr.x = rightX;
    }

    var middleWidth = this._width - (lw + rw);
    var centerHeight = this._height - (th + bh);
    if (this.cm) {
        this.cm.width = middleWidth;
        this.cm.height = centerHeight;
    }
    if (this.bm) {
        this.bm.width = middleWidth;
        this.bm.y = bottomY;
    }
    if (this.tm) {
        this.tm.width = middleWidth;
    }
    if (this.cl) {
        this.cl.height = centerHeight;
    }
    if (this.cr) {
        this.cr.height = centerHeight;
    }

    if (this.bl) {
        this.bl.y = bottomY;
    }
};

/**
 *
 * Helper function that creates a sprite that will contain a texture from
 * the TextureCache based on the frameId
 * The frame ids are created when a Texture packer file has been loaded
 *
 * @method fromFrame
 * @static
 * @param frameId {String} The frame Id of the texture in the cache
 * @param rect {Rectangle} defines tilable area
 * @return {ScaleTexture} A new Scalable Texture (e.g. a button) using
 *                        a texture from the texture cache matching the frameId
 */
ScaleContainer.fromFrame = function(frameId, rect) {
    var texture = PIXI.utils.TextureCache[frameId];
    if(!texture) {
        throw new Error('The frameId "' + frameId + '" does not exist ' +
                        'in the texture cache');
    }
    return new ScaleContainer(texture, rect);
};


/***/ }),
/* 25 */
/***/ (function(module, exports) {

/**
 * Holds all information related to a Slider change event
 *
 * @class SliderData
 * @memberof GOWN
 * @constructor
 */
function SliderData()
{
    this.value = 0;
    /**
     * The target Sprite that was interacted with
     *
     * @property target
     * @type Sprite
     */
    this.target = null;
}

module.exports = SliderData;


/***/ }),
/* 26 */
/***/ (function(module, exports) {

/**
 * wrapper around PIXI.tween OR CreateJS/TweenJS to do animations/tweening
 * for exxample for List or Scroller, see Scroller.thrownTo.
 *
 * TODO: support greensock?
 */

function Tween(target, duration, easing, type) {
    this.duration = duration;
    this.easing = easing || 'linear';
    this.type = type || this.checkLibrary();
    if (this.type === Tween.NONE) {
        this._target = target;
    }
    this.createTween(target, duration, easing);
}

Tween.prototype = Object.create( {} );
Tween.prototype.constructor = Tween;
module.exports = Tween;

Tween.PIXI_TWEEN = 'PIXI_TWEEN';
Tween.CREATEJS_TWEEN = 'CREATEJS_TWEEN';
Tween.NONE = 'NONE';

// uppercase first latter, does NOT work like capitalize in python
// it just capitalizes the first letter and let the other characters untouched
function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

// TODO: possible alternative: create own easing data type
// e.g. (in, out, inout and type)

// get string e.g. 'linear' or 'quadIn', return ease function
Tween.CREATEJS_EASING = function(ease) {
    // inQutQuad to quadInOut
    if (ease.substring(0, 5) === 'inOut') {
        ease = ease.slice(5).toLowerCase() + 'InOut';
    }
    // inQuad to quadIn
    if (ease.substring(0, 2) === 'in') {
        ease = ease.slice(2).toLowerCase() + 'In';
    }
    if (ease.substring(0, 3) === 'out') {
        ease = ease.slice(3).toLowerCase() + 'Out';
    }
    return createjs.Ease[ease];
};

Tween.PIXI_EASING = function(ease) {
    if (ease.substring(ease.length-5) === 'InOut') {
        ease = 'inOut' + capitalize(ease.slice(0, -5));
    }
    if (ease.substring(ease.length-3) === 'Out') {
        ease = 'out' + capitalize(ease.slice(0, -3));
    }
    if (ease.substring(ease.length-2) === 'In') {
        ease = 'in' + capitalize(ease.slice(0, -2));
    }
    return PIXI.tween.Easing[ease]();
};

/**
 * helper function to check if a tweening-library is present
 */
Tween.prototype.checkLibrary = function() {
    if (window.PIXI && PIXI.tween) {
        return Tween.PIXI_TWEEN;
    } else if (window.createjs && window.createjs.Tween) {
        return Tween.CREATEJS_TWEEN;
    } else {
        return Tween.NONE;
    }
};

Tween.prototype.createTween = function(target, duration, easing) {
    if (this.type === Tween.PIXI_TWEEN) {
        this._tween = PIXI.tweenManager.createTween(target);
        // tweenjs stores time in ms
        this._tween.time = duration;
        // Easing is a function in PIXI.tween.Easing
        this._tween.easing = Tween.PIXI_EASING(easing);
    } else if (this.type === Tween.CREATEJS_TWEEN) {
        createjs.Ticker.timingMode = createjs.Ticker.RAF_SYNCHED;
        createjs.Ticker.setFPS(60);
        this._tween = createjs.Tween.get(target, {loop: false});
    } else {
        this._tween = null;
    }
};

Tween.prototype.to = function(data) {
    if (this.type === Tween.PIXI_TWEEN && this._tween) {
        this._tween.stop();
        this._tween.to(data);
        this._tween.start();
    } else if (this.type === Tween.CREATEJS_TWEEN && this._tween) {
        this._tween.to(data, this.duration, Tween.CREATEJS_EASING(this.easing));
        this._tween.play();
    } else if (this.type === Tween.NONE) {
        // no tween, set values directly and without wait
        // maybe we'd like to do some basic linear transitioning
        // in the future even if there is nothing set?
        for (var key in data) {
            this._target[key] = data[key];
        }
    }
};

/**
 * stop tween
 */
Tween.prototype.remove = function() {
    if (this.type === Tween.PIXI_TWEEN && this._tween) {
        PIXI.tween.TweenManager.removeTween(this._tween);
    }
    this._tween = null;
};


/***/ }),
/* 27 */
/***/ (function(module, exports) {

module.exports = function(destination, source) {
    for (var key in source) {
        if (source.hasOwnProperty(key)) {
            if(key === 'defineProperty') {
                for (var name in source[key]) {
                    var data = source[key][name];
                    if (data.configurable === undefined) {
                         // We change our default case, so that we can
                         // overwrite properties later on
                        data.configurable = true;
                    }
                    Object.defineProperty(destination, name, data);
                }
            } else {
                destination[key] = source[key];
            }
        }
    }
    return destination;
};


/***/ }),
/* 28 */
/***/ (function(module, exports) {

/**
 * center element on parent vertically
 * @param elem
 * @param parent (optional)
 * @method centerVertical
 */
function centerVertical(elem, parent) {
    parent = parent || elem.parent;
    elem.y = Math.floor((parent.height - elem.height ) / 2);
}

/**
 * center element on parent horizontally
 * @param elem
 * @param parent (optional)
 * @method centerHorizontal
 */
function centerHorizontal(elem, parent) {
    parent = parent || elem.parent;
    elem.x = Math.floor((parent.width - elem.width ) / 2);
}


/**
 * center element on parent
 * @param elem
 * @param parent (optional)
 * @method center
 */
function center(elem, parent) {
    centerVertical(elem, parent);
    centerHorizontal(elem, parent);
}

/**
 * put element to the bottom
 * 
 * @param elem
 * @param parent (optional)
 */
function bottom(elem, parent) {
    parent = parent || elem.parent;
    elem.y = parent.height - elem.height;
}


/**
 * put element to the right of its parent.
 * 
 * @param elem
 * @param parent (optional)
 */
function right(elem, parent) {
    parent = parent || elem.parent;
    elem.x = parent.width - elem.width;
}


module.exports = {
    centerHorizontal: centerHorizontal,
    centerVertical: centerVertical,
    center: center,
    bottom: bottom,
    right: right
};


/***/ }),
/* 29 */
/***/ (function(module, exports) {


module.exports = {
    /**
     * this should be called from inside the constructor
     *
     * @method initResizeScaling
     */
    initResizeScaling: function() {
        this.resizeScaling = true; // resize instead of scale

        this.minWidth = 1;
        this.minHeight = 1;

        // update dimension flag
        this._lastWidth = NaN;
        this._lastHeight = NaN;
    },

    /**
     * update before draw call
     * redraw control for current state from theme
     *
     * @method redraw
     */
    redraw: function() {
        // remove last skin after new one has been added
        // (just before rendering, otherwise we would see nothing for a frame)
        if (this._lastSkin) {
            //this.removeChild(this._lastSkin);
            this._lastSkin.alpha = 0;
            this._lastSkin = null;
        }
        if (this.invalidState) {
            this.fromSkin(this._currentState, this.changeSkin);
        }
        var width = this.worldWidth;
        var height = this.worldHeight;
        if (this._currentSkin &&
            (this._lastWidth !== width || this._lastHeight !== height) &&
            width > 0 && height > 0) {

            this._currentSkin.width = this._lastWidth = width;
            this._currentSkin.height = this._lastHeight = height;
            this.updateDimensions();
        }
    },

    updateDimensions: function() {
    },


    updateTransform: function() {
        var wt = this.worldTransform;
        var scaleX = 1;
        var scaleY = 1;

        if(this.redraw) {

            if(this.resizeScaling) {
                var pt = this.parent.worldTransform;

                scaleX = Math.sqrt(Math.pow(pt.a, 2) + Math.pow(pt.b, 2));
                scaleY = Math.sqrt(Math.pow(pt.c, 2) + Math.pow(pt.d, 2));
            }

            this.worldWidth = Math.round(Math.max(this._width * scaleX, this.minWidth));
            this.worldHeight = Math.round(Math.max(this._height * scaleY, this.minHeight));
            this.redraw();
        }

        // obmit Control.updateTransform as it calls redraw as well
        if(!this.resizeScaling) {
            PIXI.Container.prototype.updateTransform.call(this);
        } else {
            PIXI.DisplayObject.prototype.updateTransform.call(this);

            // revert scaling
            var tx = wt.tx;
            var ty = wt.ty;
            scaleX = scaleX !== 0 ? 1/scaleX : 0;
            scaleY = scaleY !== 0 ? 1/scaleY : 0;
            wt.scale(scaleX, scaleY);
            wt.tx = tx;
            wt.ty = ty;

            for (var i = 0, j = this.children.length; i < j; ++i) {
                this.children[i].updateTransform();
            }
        }
    },

    defineProperty: {

            'height': {
                get: function() {
                    return this._height;
                },
                set: function(value) {
                    this._height = value;
                    this.minHeight = Math.min(value, this.minHeight);
                }
            },
            'width': {
                get: function() {
                    return this._width;
                },
                set: function(value) {
                    this._width = value;
                    this.minWidth = Math.min(value, this.minWidth);
                }
            }
    }
};


/***/ }),
/* 30 */
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || Function("return this")() || (1,eval)("this");
} catch(e) {
	// This works if the window reference is available
	if(typeof window === "object")
		g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ }),
/* 31 */
/***/ (function(module, exports, __webpack_require__) {

var Control = __webpack_require__(2);

/**
 * entry point for your application, makes some assumptions, (e.g. that you
 * always want fullscreen) and shortcuts some fancy stuff like a gradient
 * background.
 *
 * @class Application
 * @extends GOWN.Control
 * @memberof GOWN
 * @constructor
 * @param config {Object} - equals the renderer config for pixi with an
 *  exception: the backgroundColor is an Array a of colors it will drawn as
 *  vertical gradient
 *  (default: {backgroundColor: 0xffffff})
 * @param fullscreen {Boolean}
 *  (default: true)
 * @param width {Number} width of the canvas
 *  (default: 800)
 * @param height {Number} height of the canvas
 *  (default: 600)
 * @param renderer {WebGLRenderer|CanvasRenderer}
 *  (default: null - will create a new renderer)
 * @param stage {Stage}
 *  (default null - will use a new PIXI.Container)
 */
function Application(config, screenMode, parentId, width, height, renderer, stage) {
    screenMode = screenMode || Application.SCREEN_MODE_RESIZE;
    var fullscreen = false;
    var element = document.getElementById(parentId);
    if (screenMode === Application.SCREEN_MODE_RESIZE) {
        width = element.clientWidth;
        height = element.clientHeight;
    } else if (screenMode === Application.SCREEN_MODE_FULLSCREEN) {
        width = window.innerWidth;
        height = window.innerHeight;
        fullscreen = true;
    } else {
        width = width || 800;
        height = height || 600;
    }

    this.resizable = true;

    if (!config) {
        config = {
            backgroundColor: 0xffffff
        };
    }

    var _background; // to store background if it is an array because we want
                     // to set the backgroundColor in config to a hex value
    if (!stage || !renderer) {
        stage = new PIXI.Container();
        if (config.backgroundColor && config.backgroundColor instanceof Array) {
            _background = config.backgroundColor;
            config.backgroundColor = 0xffffff;
        }
        this._background = config.backgroundColor;
        renderer = PIXI.autoDetectRenderer(width, height, config);
        renderer.plugins.resize.element = element;
        renderer.plugins.resize.fullscreen = fullscreen;
        if (element && !fullscreen) {
            element.appendChild(renderer.view);
        } else {
            document.body.appendChild(renderer.view);
        }
    }
    /* jshint ignore:start */
    this._stage = stage;
    this._renderer = renderer;
    /* jshint ignore:end */
    this._width = renderer.width;
    this._height = renderer.height;

    this.screenMode = screenMode;

    Control.call(this);

    this.on('resize', this.onResize, this);

    stage.addChild(this);

    this.layoutInvalid = true;

    // you can set a layout to apply percentages on redraw etc.
    this.layout = this.layout || null;

    if (_background) {
        this.background = _background;
    }

    this.animate();
}

Application.prototype = Object.create( Control.prototype );
Application.prototype.constructor = Application;
module.exports = Application;

/**
 * use fixed width/height in pixel.
 */
Application.SCREEN_MODE_FIXED = 'screenModeFixed';

/**
 * use window.innerWidth/innerHeight to get the whole browser page width
 */
Application.SCREEN_MODE_FULLSCREEN = 'screenModeFullscreen';

/**
 * use resize to parent div width/height
 */
Application.SCREEN_MODE_RESIZE = 'screenModeResize';

/**
 * call requestAnimationFrame to render the application at max. FPS
 *
 * @method animate
 */
/* jshint ignore:start */
Application.prototype.animate = function() {
    var scope = this;
    var animate = function() {
        if (scope._stage) {
            scope._renderer.render(scope._stage);
            requestAnimationFrame(animate);
        }
    };
    requestAnimationFrame(animate);
};
/* jshint ignore:end */

/**
 * creates a gradient rect that can be used as background
 * (uses a separate canvas to create a new Texture)
 *
 * @method _createGradientRect
 * @private
 */
Application.prototype._createGradientRect = function(gradient, width, height) {
    var bgCanvas = document.createElement('canvas');
    bgCanvas.width = width || 256;
    bgCanvas.height = height || 256;
    var ctx = bgCanvas.getContext('2d');
    var linearGradient = ctx.createLinearGradient(0, 0, 0, bgCanvas.height);
    for (var i = 0; i < gradient.length; i++) {
        var color = gradient[i];
        if (typeof(color) === 'number') {
            color = '#' +  gradient[i].toString(16);
        }
        linearGradient.addColorStop(i, color);
    }
    ctx.fillStyle = linearGradient;
    ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);
    return PIXI.Texture.fromCanvas(bgCanvas);
};

/**
 * clean application: remove event listener, free memory
 * (can also remove the canvas from the DOM tree if wanted)
 *
 * @method destroy
 * @param [destroyChildren=false] {boolean} if set to true, all the children will have their destroy method called as well
 * @param [removeCanvas=true] {boolean} destroys the canvas and remove it from the dom tree
 */
Application.prototype.destroy = function(destroyChildren, removeCanvas) {
    removeCanvas = removeCanvas === undefined || removeCanvas;
    this._removeBackground();
    PIXI.Container.prototype.destroy.call(this, destroyChildren);
    if (removeCanvas) {
        document.body.removeChild(this._renderer.view);
    }
    this._stage = null;
    this._renderer = null;
};

/**
 * redraw scene, apply layout if required
 */
Application.prototype.redraw = function() {
    if (this.layoutInvalid && this.layout) {
        this.layout.layoutContainer(this);
    }
    this.layoutInvalid = false;
};

/**
 * called when the browser window / the application is resized
 * will set the dimensions of the canvas and layout children
 * (if it has a layout)
 *
 * @method resize
 */
Application.prototype.onResize = function(eventData) {
    this._width = eventData.data.width;
    this._height = eventData.data.height;
    this._renderer.resize(this._width, this._height);
    if (this.bg) {
        // TODO: add special layout for this and use percentWidth/Height of 100
        this.bg.width = this._width;
        this.bg.height = this._height;
    }
    this.layoutInvalid = true;
};

/**
 * allow layouting of children
 *
 * @property layout
 * @type GOWN.layout.Layout
 */
Object.defineProperty(Application.prototype, 'layout', {
    get: function() {
        return this._layout;
    },
    set: function(value) {
        if (value === this._layout) {
            return;
        }
        this._layout = value;
        this.layoutInvalid = true;
    }
});

/**
 * remove background
 * @method _removeBackground
 * @private
 */
Application.prototype._removeBackground = function() {
    if (this.bg) {
        this.removeChild(this.bg);
        this.bg = null;
    }
};

/**
 * set fullscreen and resize to screen size
 *
 * @property enabled
 * @type Boolean
 */
Object.defineProperty(Application.prototype, 'screenMode', {
    get: function() {
        return this._screenMode;
    },
    set: function(value) {
        if (value === Application.SCREEN_MODE_FULLSCREEN) {
            this._renderer.view.style.top = 0;
            this._renderer.view.style.left = 0;
            this._renderer.view.style.right = 0;
            this._renderer.view.style.bottom = 0;
            this._renderer.view.style.position = 'absolute';
        }
        this._screenMode = value;
    }
});

/**
 * set and draw background
 *
 * @property enabled
 * @type Boolean
 */
Object.defineProperty(Application.prototype, 'background', {
    get: function() {
        return this._background;
    },
    set: function(value) {
        if (value === this._background) {
            return;
        }
        this._removeBackground();
        if (value instanceof Array) {
            this.bg = new PIXI.Sprite(this._createGradientRect(value));
            this.bg.width = this._width;
            this.bg.height = this._height;
            this.addChildAt(this.bg, 0);
        } else {
            this._renderer.backgroundColor = value;
        }
        this._background = value;
    }
});


/***/ }),
/* 32 */
/***/ (function(module, exports, __webpack_require__) {

var InputControl = __webpack_require__(5),
    TextInput = __webpack_require__(18);

/**
 * The basic AutoComplete. Needed for input with suggestions
 *
 * @class AutoComplete
 * @extends GOWN.TextInput
 * @memberof GOWN
 * @constructor
 */
function AutoComplete(text, theme, skinName) {
    this.skinName = skinName || AutoComplete.SKIN_NAME;
    this._validStates = this._validStates || AutoComplete.stateNames;
    this._displayAsPassword = false;
    this.results = this.source = [];
    this.hoveredElementText = null;

    TextInput.call(this, theme, skinName);
    this.text = text;

    this._minAutoCompleteLength = 2;
    this._limitTo = 5;
}

AutoComplete.prototype = Object.create(TextInput.prototype);
AutoComplete.prototype.constructor = AutoComplete;
module.exports = AutoComplete;

AutoComplete.prototype.createSuggestionItem = function (text, width, height) {
    var itemText = new PIXI.Text(text, this.theme.textStyle ? this.theme.textStyle.clone() : {
            font: '20px Arial',
            fill: 0x4E5769
        }); // use own styles
    var container = new PIXI.Container();
    if (this.hoveredElementText && this.hoveredElementText === itemText.text) {
        var background = new PIXI.Graphics()
            .beginFill(this.theme.hover ? this.theme.hover.color : 0xDDDDDD)
            .drawRect(0, 0, width, height)
            .endFill();
        container.addChild(background);
    }

    itemText.x = this.textOffset.x;
    itemText.y = this.textOffset.y;

    container.hitArea = new PIXI.Rectangle(0, 0, width, height);

    container.interactive = true;
    container.click = this.selectResultElement.bind(this, itemText.text);
    container.tap = this.selectResultElement.bind(this, itemText.text);
    container.mouseover = this.hoverResultElement.bind(this, itemText.text);
    container.mouseout = this.removeHoverResultElement.bind(this);

    container.addChild(itemText);

    return container;
};

AutoComplete.prototype.drawResults = function (text) {
    if (text.length < this._minAutoCompleteLength) {
        this.results = [];
    } else {
        var lowerCaseText = text.toString().toLowerCase();
        var results = this.source.filter(function (el) {
            var elementText = el.text.toString().toLowerCase();
            return elementText.indexOf(lowerCaseText) >= 0;
        });
        if (results.length === 1 && results[0].text.toString() === text.toString()) {
            results = [];
        }
        if (this.limitTo) {
            results = results.slice(0, this.limitTo);
        }
        this.results = results;
    }

    var wrapper = new PIXI.Graphics();
    wrapper.beginFill(this.theme.background ? this.theme.background.color : 0xFFFFFF, 1);
    wrapper.lineStyle(1, this.theme.border ? this.theme.border.color : 0xDDDDDD);
    wrapper.y = 20;
    wrapper.moveTo(0, 0);
    wrapper.lineTo(0, this.results.length * 20);
    wrapper.lineTo(260, this.results.length * 20);
    wrapper.lineTo(260, 0);
    wrapper.lineTo(0, 0);
    wrapper.endFill();

    var inner = new PIXI.Container();

    for (var i = 0; i < this.results.length; i++) {
        var container = this.createSuggestionItem(this.results[i].text, 260, 20);
        container.y = i * 20;
        inner.addChild(container);
    }
    wrapper.addChild(inner);

    this.wrapper = wrapper;
    this.addChild(this.wrapper);
};

AutoComplete.prototype.selectResultElement = function (text) {
    this.toggleResults();
    this.text = text;
};

AutoComplete.prototype.toggleResults = function () {
    this.results = [];
    this.removeChild(this.wrapper);
};

AutoComplete.prototype.hoverResultElement = function (elementText) {
    if (elementText !== this.hoveredElementText) {
        //this.currentState = AutoComplete.HOVER_CONTAINER;
        this.hoveredElementText = elementText;
        this.redrawResult();
    }
};

AutoComplete.prototype.removeHoverResultElement = function () {
    //this.currentState = AutoComplete.CLICKED;
    this.hoveredElementText = null;
    this.redrawResult();
};

AutoComplete.prototype.redrawResult = function () {
    this.removeChild(this.wrapper);
    this.drawResults(this.text);
};

AutoComplete.prototype.onMouseUpOutside = function () {
    if (this.hasFocus && !this._mouseDown) {
        this.blur();
    }
    this._mouseDown = false;
    this.toggleResults();
};

AutoComplete.HOVER_CONTAINER = 'hoverContainer';

AutoComplete.CLICKED = 'clicked';

AutoComplete.stateNames = InputControl.stateNames.concat([
    AutoComplete.HOVER_CONTAINER, AutoComplete.CLICKED
]);

AutoComplete.prototype.setText = function(text) {
    TextInput.prototype.setText.call(this,text);
    if (this._source) {
        this.toggleResults();
        this.drawResults(text);
    }
};

/**
 *
 * @property source
 * @type Array
 */
Object.defineProperty(AutoComplete.prototype, 'source', {
    get: function () {
        return this._source;
    },
    set: function (source) {
        if (this._source === source) {
            return;
        }
        this._source = source;
    }
});


/**
 *
 * @property results
 * @type Array
 */
Object.defineProperty(AutoComplete.prototype, 'results', {
    get: function () {
        return this._results;
    },
    set: function (results) {
        if (this._results === results) {
            return;
        }
        this._results = results;
    }
});

/**
 * The minimum number of entered characters required to request
 * suggestions from the AutoCompleteList.
 *
 * @property minAutoCompleteLength
 * @type Number
 */
Object.defineProperty(AutoComplete.prototype, 'minAutoCompleteLength', {
    get: function () {
        return this._minAutoCompleteLength;
    },
    set: function (minAutoCompleteLength) {
        if (this._minAutoCompleteLength === minAutoCompleteLength) {
            return;
        }
        this._minAutoCompleteLength = minAutoCompleteLength;
    }
});

/**
 * The maximum number of suggestions that show at one time from the AutoCompleteList.
 * If 0, all suggestions will be shown.
 *
 * @property limitTo
 * @type Number
 */
Object.defineProperty(AutoComplete.prototype, 'limitTo', {
    get: function () {
        return this._limitTo;
    },
    set: function (limitTo) {
        if (this._limitTo === limitTo) {
            return;
        }
        this._limitTo = limitTo;
    }
});


/***/ }),
/* 33 */
/***/ (function(module, exports, __webpack_require__) {

var ToggleButton = __webpack_require__(0);

/**
	* A toggle control that contains a label and a box that may be checked
	* or not to indicate selection.
  *
  * @class Check
  * @extends GOWN.ToggleButton
  * @memberof GOWN
  * @constructor
  */
function Check(theme, skinName) {
    // TODO: use and place Label from ToggleButton
    skinName = skinName || Check.SKIN_NAME;
    ToggleButton.call(this, theme, skinName);
}

Check.prototype = Object.create( ToggleButton.prototype );
Check.prototype.constructor = Check;
module.exports = Check;

// name of skin that will be applied
Check.SKIN_NAME = 'check';


/***/ }),
/* 34 */
/***/ (function(module, exports, __webpack_require__) {

var Control = __webpack_require__(2);
var ToggleButton = __webpack_require__(0);
var List = __webpack_require__(15);
var Point = PIXI.Point;

/**
 * PickerList allows the user to select an option from a list
 *
 * @class PickerList
 * @extends PIXI_UI.Control
 * @memberof PIXI_UI
 * @constructor
 */
function PickerList(theme) {
    this.theme = theme;

    Control.call(this);

    // TODO: Icons for Button
    this._listFactory = this._listFactory || this._defaultListFactory;
    this._buttonFactory = this._buttonFactory || this._defaultButtonFactory;

    // TODO: implement PopUpManager!
    this.popUpParent = this;

    this.invalidList = true;
    this.invalidButton = true;
}

PickerList.prototype = Object.create( Control.prototype );
PickerList.prototype.constructor = PickerList;
module.exports = PickerList;

// name of skin that will be applied (ignored for testing right now ;-) )
PickerList.SKIN_NAME = 'picker_list';

PickerList.prototype._clickList = function() {
    if (!this.open) {
        this.openList();
    } else {
        this.closeList();
    }
};



/**
 * Creates and adds the list sub-component and removes the old instance, if one exists.
 * Meant for internal use, and subclasses may override this function with a custom implementation.
 */
PickerList.prototype._defaultListFactory = function(theme) {
    return new List(theme);
};

PickerList.prototype._defaultButtonFactory = function(theme) {
    return new ToggleButton(theme);
};

/**
 * Opens the pop-up list, if it isn't already open.
 */
PickerList.prototype.openList = function() {
    if (this.popUpParent === this) {
        this.list.y = this.height;
    } else {
        var pos = new Point(0, this.height);
        pos = this.toGlobal(pos);
        pos = this.popUpParent.toLocal(pos);
        this.list.position = pos;
    }
    this.list.clippingInvalid = true;
    this.popUpParent.addChild(this.list);
    this.open = true;
};

/**
 * Closes the pop-up list, if it is open.
 */
PickerList.prototype.closeList = function() {
    this.popUpParent.removeChild(this.list);
    this.open = false;
};

Object.defineProperty(PickerList.prototype, 'itemRendererFactory', {
    set: function(itemRendererFactory) {
        if (this.list) {
            this.list.itemRendererFactory = itemRendererFactory;
        }
        this._itemRendererFactory = itemRendererFactory;
    },
    get: function() {
        return this._itemRendererFactory;
    }
});

Object.defineProperty(PickerList.prototype, 'dataProvider', {
    set: function(dataProvider) {
        if (this.list) {
            this.list.dataProvider = dataProvider;
        }
        this._dataProvider = dataProvider;
    },
    get: function() {
        return this._dataProvider;
    }
});

Object.defineProperty(PickerList.prototype, 'itemRendererProperties', {
    set: function(itemRendererProperties) {
        if (this.list) {
            this.list.itemRendererProperties = itemRendererProperties;
        }
        this._itemRendererProperties = itemRendererProperties;
    },
    get: function() {
        return this._itemRendererProperties;
    }
});

PickerList.prototype.createButton = function() {
    this.button = this._buttonFactory(this.theme);

    this.button.width = this.width;
    this.button.height = this.height;

    this.button.on('mouseup', this._clickList, this);
    this.button.on('touchend', this._clickList, this);

    this.addChild(this.button);
};

PickerList.prototype.createList = function() {
    this.list = this._listFactory(this.theme);
    if (this.dataProvider) {
        this.list._dataProvider = this.dataProvider;
    }
    if (this.itemRendererFactory) {
        this.list.itemRendererFactory = this.itemRendererFactory;
    }
    if (this.itemRendererProperties) {
        this.list.itemRendererProperties = this.itemRendererProperties;
    }
    // forward list events
    this.list.on(List.CHANGE, this._listChange, this);
};

/**
 * forward list events
 */
PickerList.prototype._listChange = function(itemRenderer, value) {
    this.emit(List.CHANGE, itemRenderer, value);
    if (this.button && value) {
        this.button.label = itemRenderer.label;
    }
    this.closeList();
};

PickerList.prototype.redraw = function() {
    if (this.invalidButton) {
        if (this.button) {
            this.button.off('click', this._clickList, this);
            this.button.off('tap', this._clickList, this);
        }
        this.createButton();
        this.invalidButton = false;
    }
    if (this.invalidList) {
        this.createList();
        this.invalidList = false;
    }
};

PickerList.prototype.destroy = function() {
    if (this.button) {
        this.button.off('click', this._clickList, this);
        this.button.off('tap', this._clickList, this);
    }
    this.button.destroy();
    if (this.list) {
        this.list.destroy();
    }
};
// TODO: setter/gettter for List to get selectedItem
// TODO: prompt
// TODO: PopupManager (!)


/***/ }),
/* 35 */
/***/ (function(module, exports, __webpack_require__) {

var ToggleButton = __webpack_require__(0);

/**
  * A toggleable control that exists in a set that requires a single, exclusive toggled item.
  *
  * @class Radio
  * @extends GOWN.ToggleButton
  * @memberof GOWN
  * @constructor
  */
function Radio(theme, skinName) {
    skinName = skinName || Radio.SKIN_NAME;
    ToggleButton.call(this, theme, skinName);
}

Radio.prototype = Object.create( ToggleButton.prototype );
Radio.prototype.constructor = Radio;
module.exports = Radio;

// name of skin that will be applied
Radio.SKIN_NAME = 'radio';

/**
 * Create/Update the label of the button.
 *
 * @property label
 * @type String
 */
Object.defineProperty(Radio.prototype, 'toggleGroup', {
    get: function() {
        return this._toggleGroup;
    },
    set: function(toggleGroup) {
        if(this._toggleGroup === toggleGroup) {
            return;
        }
        this._toggleGroup = toggleGroup;
        toggleGroup.addItem(this);
    }
});


/***/ }),
/* 36 */
/***/ (function(module, exports, __webpack_require__) {

var Scroller = __webpack_require__(9);
//var ScrollBar = require('./ScrollBar');

/**
 * @class ScrollContainer
 * @extends GOWN.Scroller
 * @memberof GOWN
 * @constructor
 */
function ScrollContainer(theme) {
    Scroller.call(this, theme);
}

ScrollContainer.prototype = Object.create( Scroller.prototype );
ScrollContainer.prototype.constructor = ScrollContainer;
module.exports = ScrollContainer;


/***/ }),
/* 37 */
/***/ (function(module, exports) {



/***/ }),
/* 38 */
/***/ (function(module, exports, __webpack_require__) {

var Scrollable = __webpack_require__(6);

/**
 * Simple slider with min. and max. value
 *
 * @class Slider
 * @extends GOWN.Scrollable
 * @memberof GOWN
 * @constructor
 */
// TODO: move stuff from Scrollable back here?
function Slider(theme) {
    this._skinName = this._skinName || Slider.SKIN_NAME;

    Scrollable.call(this, theme);
}

Slider.prototype = Object.create( Scrollable.prototype );
Slider.prototype.constructor = Slider;
module.exports = Slider;

Slider.SKIN_NAME = 'scroll_bar';


/***/ }),
/* 39 */
/***/ (function(module, exports, __webpack_require__) {

var InputControl = __webpack_require__(5);
/**
 * A text entry control that allows users to enter and edit multiple lines of
 * uniformly-formatted text with the ability to scroll.
 *
 * @class TextInput
 * @extends GOWN.InputControl
 * @memberof GOWN
 * @param text editable text shown in input
 * @param displayAsPassword Display TextInput as Password (default false)
 * @param theme default theme
 * @constructor
 */

function TextArea(theme, skinName) {
    // show and load background image as skin (exploiting skin states)
    this.skinName = skinName || TextArea.SKIN_NAME;
    this._validStates = this._validStates || InputControl.stateNames;

    InputControl.call(this, theme);

    this._fromPos = new PIXI.Point(0, 0);
    this._toPos = new PIXI.Point(0, 0);
    this._fromText = new PIXI.Point(0, 0);
    this._toText = new PIXI.Point(0, 0);
}

TextArea.prototype = Object.create(InputControl.prototype);
TextArea.prototype.constructor = TextArea;
module.exports = TextArea;


// name of skin
TextArea.SKIN_NAME = 'text_input';


TextArea.prototype.updateSelectionBg = function() {
    var start = this.selection[0],
        end = this.selection[1];
    this.selectionBg.clear();
    if (start === end) {
        return;
    }
    if (start < end) {
        this._drawSelectionBg(start, end);
    } else if (start > end) {
        this._drawSelectionBg(end, start);
    }
    this.selectionBg.x = this.pixiText.x;
    this.selectionBg.y = this.pixiText.y;
};


/**
 * calculate position in Text
 */
TextArea.prototype.textToLinePos = function(textPos, position) {
    var lines = this.getLines();
    var x = 0;
    for (var y = 0; y < lines.length; y++) {
        var lineLength = lines[y].length;
        if (lineLength < textPos) {
            textPos -= lineLength + 1;
        } else {
            x = textPos;
            break;
        }
    }

    if (!position) {
        position = new PIXI.Point(x, y);
    } else {
        position.x = x;
        position.y = y;
    }
    return position;
};

/**
 * new selection over multiple lines
 */
TextArea.prototype._drawSelectionBg = function (fromTextPos, toTextPos) {
    this.textToPixelPos(fromTextPos, this._fromPos);
    this.textToPixelPos(toTextPos, this._toPos);

    this.selectionBg.beginFill(0x0080ff);
    if (this._toPos.y === this._fromPos.y) {
        this.selectionBg.drawRect(
            this._fromPos.x,
            this._fromPos.y,
            this._toPos.x - this._fromPos.x,
            this.lineHeight());
        return;
    }

    this.textToLinePos(fromTextPos, this._fromText);
    this.textToLinePos(toTextPos, this._toText);
    var lines = this.getLines();
    // draw till the end of the line
    var startPos = this._fromText.x;
    for (var i = this._fromText.y; i < this._toText.y; i++) {
        var text = lines[i];
        this.selectionBg.drawRect(
            startPos > 0 ? this._fromPos.x : 0,
            i * this.lineHeight(),
            this.textWidth(text.substring(startPos, text.length)),
            this.lineHeight());
        startPos = 0;
    }
    this.selectionBg.drawRect(0,
        this._toPos.y,
        this._toPos.x,
        this.lineHeight());
};

TextArea.prototype.getLines = function() {
    var wrappedText = this.pixiText.wordWrap(this.text);
    return wrappedText.split(/(?:\r\n|\r|\n)/);
};


Object.defineProperty(InputControl.prototype, 'width', {
    get: function () {
        return this._width;
    },
    set: function(value) {
        this._width = value;
        this.minWidth = Math.min(value, this.minWidth);
        if (this.pixiText) {
            this.pixiText.style.wordWrapWidth = value - this.textOffset.x * 2;
            this._cursorNeedsUpdate = true;
            this._selectionNeedsUpdate = true;
        }
    }
});

Object.defineProperty(TextArea.prototype, 'style', {
    get: function() {
        return this.textStyle;
    },
    set: function(style) {
        this.cursorStyle = style;
        if (this.cursor) {
            this.cursor.style = style;
        }
        style = style.clone();
        style.wordWrap = true;
        if (!style.wordWrapWidth && this.textOffset && this.width) {
            style.wordWrapWidth = this.width - this.textOffset.x * 2;
        }
        this.textStyle = style;
        if (this.pixiText) {
            this.pixiText.style = style;
        }
        this._cursorNeedsUpdate = true;
    }
});


/***/ }),
/* 40 */
/***/ (function(module, exports, __webpack_require__) {

var EventEmitter = __webpack_require__(3);
var ToggleButton = __webpack_require__(0);

/**
 * Controls the selection of two or more toggles
 * (RadioButtons/ToggleButton/Check instances)
 * where only one may be selected at a time
 *
 * @class ToggleGroup
 * @memberof GOWN
 * @constructor
 */
function ToggleGroup() {
    // list of toggle (RadioButtons/ToggleButton/Check) in the group
	this._items = [];
    // The currently selected toggle.
	this._selectedItem = null;
    // Determines if the user can deselect the currently selected item or not.
    this._isSelectionRequired = true;
	EventEmitter.call(this);
}

ToggleGroup.prototype = Object.create( EventEmitter.prototype );
ToggleGroup.prototype.constructor = ToggleGroup;
module.exports = ToggleGroup;

ToggleGroup.CHANGE = 'change';

/**
 * Adds a toggle to the group.
 *
 * @property radioButton
 * @type RadioButton
 */
ToggleGroup.prototype.addItem = function(item) {
    if (this._items.indexOf(item) === -1) {
    	this._items.push(item);
		item.on(ToggleButton.CHANGE, this._toggleChanged, this);
        // new radio button is selected, unselect the old one
    	if (item.selected) {
    		if (this.selectedItem) {
    			this.selectedItem.setSelected(false);
    		}
    		this.selectedItem = item;
    	}
    }
};

ToggleGroup.prototype._toggleChanged = function(item) {
	if (item === this.selectedItem && this._isSelectionRequired && !item.selected) {
		item.setSelected(true);
	} else if (item.selected) {
		this.selectedItem = item;
	}
};

/**
 * Remove a Radio Button that is currently being tracked
 *
 * @property radioButton
 * @type RadioButton
 */
ToggleGroup.prototype.removeItem = function(item) {
	var index = this._items.indexOf(item);
	if (index !== -1) {
		item.off(ToggleButton.CHANGE, this._toggleChanged, this);
		this._items.remove(index);
        // removed item was selected!
		if (this.selectedItem === item) {
			this.selectedItem = null;
		}
	}
};

/**
 * remove all event listener, clear items-list and set selectedItem to null.
 */
ToggleGroup.prototype.destroy = function() {
	while (this._items.length > 0) {
		var item = this._items.pop();
		item.off(ToggleButton.CHANGE, this._toggleChanged, this);
	}
	this.selectedItem = null;
};

/**
 * The currently selected toggle
 *
 * @property selectedItem
 * @type Check
 */
Object.defineProperty(ToggleGroup.prototype, 'selectedItem', {
    get: function() {
        return this._selectedItem;
    },
    set: function(item) {
        if (item === null && this._isSelectionRequired) {
            // item is null, but we need to select something, so we assume
            // the user wants to set the first item as selected instead
            item = this._items[0];
        } else if (this._items.indexOf(item) === -1) {
            return;
        }
        if (item) {
            item.setSelected(true);
        }
        // unselect any previously selected item
        if (this.selectedItem) {
	        this._selectedItem.setSelected(false);
        }
		this._selectedItem = item;
		this.emit(ToggleGroup.CHANGE, item);
    }
});


/**
 * The index of the currently selected toggle.
 *
 * @property selectedIndex
 * @type RadioButton
 */
Object.defineProperty(ToggleGroup.prototype, 'selectedIndex', {
    get: function() {
        return this._items.indexOf(this._selectedItem);
    },
    set: function(index) {
        if (index >= 0 && index < this._items.length &&
            this.selectedIndex !== index) {
            this.selectedItem = this._items[index];
        }
    }
});

/**
 * Determines if the user can deselect the currently selected item or not.
 */
Object.defineProperty(ToggleGroup.prototype, 'isSelectionRequired', {
    get: function () {
        return this._isSelectionRequired;
    },
    set: function(isSelectionRequired) {
        if (isSelectionRequired && !this._selectedItem && this._items.length > 0) {
            this.selectedItem = this._items[0];
        }
        this._isSelectionRequired = isSelectionRequired;
    }
});


/***/ }),
/* 41 */
/***/ (function(module, exports, __webpack_require__) {

/**
 * @file        Main export of the gown.js core library
 * @author      Andreas Bresser <andreasbresser@gmail.com>
 * @copyright   2015 Andreas Bresser
 * @license     {@link https://github.com/brean/gown.js/blob/master/LICENSE|Apache License}
 */

/**
 * @namespace GOWN.core
 */
module.exports = {
    Control:        __webpack_require__(2),
    Skinable:       __webpack_require__(7),
};


/***/ }),
/* 42 */
/***/ (function(module, exports, __webpack_require__) {

var EventEmitter = __webpack_require__(3);

/**
 * The keyboard manager deals with key events. Any DisplayObject can be interactive
 * if its interactive parameter is set to true (similar to the InteractionManager
 * in PIXI)
 *
 * @class
 * @extends EventEmitter
 * @memberof GOWN.interaction
 * @param renderer {PIXI.CanvasRenderer|PIXI.WebGLRenderer} A reference to the current renderer
 * @param [options] {object}
 * @param [options.autoPreventDefault=true] {boolean} Should the manager automatically prevent default browser actions.
 */
// TODO (maybe): move this to an own external lib for PIXI-Keyboard interaction
// TODO: show keyboard in Cocoon.io - see Cocoon.Dialog.showKeyboard
function KeyboardManager(renderer, options) {
    EventEmitter.call(this);

    options = options || {};

    /**
     * The renderer this interaction manager works for.
     *
     * @member {PIXI.SystemRenderer}
     */
    this.renderer = renderer;

    /**
     * Should default browser actions automatically be prevented.
     *
     * @member {boolean}
     * @default false
     */
    this.autoPreventDefault = options.autoPreventDefault !== undefined ? options.autoPreventDefault : false;

    /**
     * An event data object to handle all the event tracking/dispatching
     *
     * @member {object}
     */
    this.eventData = {
        stopped: false,
        target: null,
        type: null,
        data: {},
        stopPropagation:function(){
            this.stopped = true;
        }
    };

    this.onKeyUp = this.onKeyUp.bind(this);
    this.keyUpProcess = this.keyUpProcess.bind(this);

    this.onKeyDown = this.onKeyDown.bind(this);
    this.keyDownProcess = this.keyDownProcess.bind(this);

    /**
     * Fired when a key (usually from a keyboard) is pressed
     *
     * @event mouseout
     * @memberof PIXI.interaction.InteractionManager#
     */


     this.addEvents();
}

KeyboardManager.prototype = Object.create(EventEmitter.prototype);
KeyboardManager.prototype.constructor = KeyboardManager;
module.exports = KeyboardManager;


 /**
 * Registers all the DOM events
 *
 * @private
 */
KeyboardManager.prototype.addEvents = function () {
    if (window.document.body) {
        // Ineternet Explorer only listens to key-events on a dom-object,
        // it ignores them when we listen on document
        window.document.body.addEventListener('keydown', this.onKeyDown, true);
        window.document.body.addEventListener('keyup', this.onKeyUp, true);
    } else {
        window.document.addEventListener('keydown', this.onKeyDown, true);
        window.document.addEventListener('keyup', this.onKeyUp, true);
    }

    this.eventsAdded = true;
};

/**
 * Removes all the DOM events that were previously registered
 *
 * @private
 */
KeyboardManager.prototype.removeEvents = function () {
    if (window.document.body) {

        window.document.body.removeEventListener('keydown', this.onKeyDown, true);
        window.document.body.removeEventListener('keyup', this.onKeyUp, true);
    } else {
        window.document.removeEventListener('keydown', this.onKeyDown, true);
        window.document.removeEventListener('keyup', this.onKeyUp, true);
    }
    this.eventsAdded = false;
};

/**
 * Is called when the key is pressed down
 *
 * @param event {Event} The DOM event of a key being pressed down
 * @private
 */
KeyboardManager.prototype.onKeyDown = function (event) {
    if (this.autoPreventDefault) {
        event.preventDefault();
    }
    this._keyEvent(event);
    this.processInteractive(this.renderer._lastObjectRendered, this.keyDownProcess);
    this.emit('keydown', this.eventData);
};

/**
 * Is called when the key is released
 *
 * @param event {Event} The DOM event of a key being released
 * @private
 */
KeyboardManager.prototype.onKeyUp = function (event) {
    if (this.autoPreventDefault) {
        event.preventDefault();
    }
    this._keyEvent(event);
    this.processInteractive(this.renderer._lastObjectRendered, this.keyUpProcess);
    this.emit('keyup', this.eventData);
};

/**
 * Handle original key event and forward it to gown
 *
 * @param event {Event} The DOM event of a key being released
 * @param type {string} type of the event (keyup or keydown)
 * @private
 */
KeyboardManager.prototype._keyEvent = function(event) {

    this.eventData.stopped = false;
    this.eventData.originalEvent = event;
    this.eventData.data = this.getKeyData(event);

    if (this.autoPreventDefault) {
        event.preventDefault();
    }
};

/**
 * Grabs the data from the keystroke
 * @private
 */
KeyboardManager.prototype.getKeyData = function (event) {
    return {
        altKey: event.altKey,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        key: event.key,
        originalEvent: event
    };
};

KeyboardManager.prototype.keyUpProcess = function(displayObject) {
    this.dispatchEvent( displayObject, 'keyup', this.eventData );
};

KeyboardManager.prototype.keyDownProcess = function(displayObject) {
    this.dispatchEvent( displayObject, 'keydown', this.eventData );
};

/**
 * traverse through the scene graph to call given function on all displayObjects
 * that can receive keys
 *
 * @param displayObject {PIXI.Container|PIXI.Sprite|PIXI.extras.TilingSprite} the displayObject that will be resized (recurcsivly crawls its children)
 * @param [func] {Function} the function that will be called on each resizable object. The displayObject will be passed to the function
 */
KeyboardManager.prototype.processInteractive = function (displayObject, func)
{
    if(!displayObject || !displayObject.visible || displayObject.enabled === false)
    {
        return false;
    }

    var children = displayObject.children;

    for (var i = children.length-1; i >= 0; i--) {
        // unlike the InteractionManager we iterate over ALL children
        // and check every one if it is resizable, because
        // we assume that resize is something that could affect every component
        // not only the one that has focus.
        var child = children[i];
        this.processInteractive(child, func);
    }

    // only the ones who can receive keys (e.g. InputControl) will listen to
    if (displayObject.receiveKeys) {
        func(displayObject);
    }
};

/**
 * Dispatches an event on the display object that has resizable set to true
 *
 * @param displayObject {PIXI.Container|PIXI.Sprite|PIXI.extras.TilingSprite} the display object in question
 * @param eventString {string} the name of the event (e.g, resize or orientation)
 * @param eventData {object} the event data object
 * @private
 */
KeyboardManager.prototype.dispatchEvent = function ( displayObject, eventString, eventData )
{
    if(!eventData.stopped)
    {
        eventData.target = displayObject;
        eventData.type = eventString;

        displayObject.emit( eventString, eventData );

        if( displayObject[eventString] )
        {
            displayObject[eventString]( eventData );
        }
    }
};

KeyboardManager.prototype.destroy = function(){
    this.removeEvents();
    this.removeAllListeners();
    this.renderer = null;
    this.eventData = null;
    this.onKeyUp = null;
    this.keyUpProcess = null;
    this.onKeyDown = null;
    this.keyDownProcess = null;
};

PIXI.WebGLRenderer.registerPlugin('keyboard', KeyboardManager);
PIXI.CanvasRenderer.registerPlugin('keyboard', KeyboardManager);


/***/ }),
/* 43 */
/***/ (function(module, exports, __webpack_require__) {

var EventEmitter = __webpack_require__(3);

/**
 * The resize manager deals with changes in the Application size
 * e.g. if the browser window has been resized because the keyboard is shown
 * or the device has been rotated on mobile or the user resized it on the
 * desktop with his mouse.
 *
 * @class
 * @extends EventEmitter
 * @memberof GOWN.interaction
 * @param renderer {PIXI.CanvasRenderer|PIXI.WebGLRenderer} A reference to the current renderer
 * @param [options] {object}
 * @param [options.autoPreventDefault=true] {boolean} Should the manager automatically prevent default browser actions.
 */

 // TODO: orientation change for cordova and cocoon ('orientationchange' and Cocoon.Device.getOrientation())
 // TODO: take a look at phaser ScaleManager - see https://github.com/photonstorm/phaser/blob/v2.4.2/src/core/ScaleManager.js
 // TODO: check single Canvas-DOM-Element, not only whole window (see https://github.com/marcj/css-element-queries )

function ResizeManager(renderer, options) {
    EventEmitter.call(this);

    options = options || {};

    /**
     * The renderer this interaction manager works for.
     *
     * @member {PIXI.SystemRenderer}
     */
    this.renderer = renderer;

    /**
     * Should default browser actions automatically be prevented.
     *
     * @member {boolean}
     * @default true
     */
    this.autoPreventDefault = options.autoPreventDefault !== undefined ? options.autoPreventDefault : true;

    /**
     * should we use the whole browser width/height (window.innerHeight/Width)
     *
     * @member {boolean}
     * @default false
     */
    this.fullscreen = options.fullscreen || false;

    this.element = null;

    this.resizeTimeout = 0;

    this.useResizeDoneTimeout = options.useResizeDoneTimeout !== undefined ? options.useResizeDoneTimeout : true;

    /**
     * An event data object to handle all the event tracking/dispatching
     *
     * @member {object}
     */
    this.eventData = {
        stopped: false,
        target: null,
        type: null,
        data: {},
        stopPropagation:function(){
            this.stopped = true;
        }
    };

     this.onResize = this.onResize.bind(this);
     this.processResize = this.processResize.bind(this);

     this.addEvents();
}

ResizeManager.prototype = Object.create(EventEmitter.prototype);
ResizeManager.prototype.constructor = ResizeManager;
module.exports = ResizeManager;

/**
 * time after the resize when we will update
 * (prevent the canvas from flickering when resizing)
 */
ResizeManager.RESIZE_DONE_TIMEOUT = 100;

 /**
 * Registers all the DOM events
 *
 * @private
 */
ResizeManager.prototype.addEvents = function () {
    window.addEventListener('resize', this.onResize, true);
    this.eventsAdded = true;
};

/**
 * Removes all the DOM events that were previously registered
 *
 * @private
 */
ResizeManager.prototype.removeEvents = function () {
    window.removeEventListener('resize', this.onResize, true);
    this.eventsAdded = false;
};

/**
 * Is called when the application/browser window gets resized
 *
 * @param event {Event} The DOM event of a key being pressed down
 * @private
 */
ResizeManager.prototype.onResize = function (_event) {
    if (!this.element && this.fullscreen === false) {
        // we assume you have a fixed size?!
        // TODO: do not add resizeManager in the first place?
        return;
    }
    if (this.autoPreventDefault) {
        _event.preventDefault();
    }

    if (this.useResizeDoneTimeout) {
        var scope = this;
        if (this.resizeTimeout) {
            clearInterval(this.resizeTimeout);
        }
        this.resizeTimeout = setInterval(function () {
            clearInterval(scope.resizeTimeout);
            scope._resizeEvent(_event);
        }, ResizeManager.RESIZE_DONE_TIMEOUT);
    } else {
        this._resizeEvent(_event);
    }

};


/**
 * Handle original resize event and forward it
 *
 * @param event {Event} The DOM event
 * @private
 */
ResizeManager.prototype._resizeEvent = function(event) {
    this.eventData.stopped = false;

    this.eventData.data = this.getSizeData(event);

    if (this.autoPreventDefault) {
        event.preventDefault();
    }

    this.processInteractive(this.renderer._lastObjectRendered, this.processResize);
    this.emit('resize', this.eventData);
};


/**
 * Grabs the size from the browser window
 * @private
 */
ResizeManager.prototype.getSizeData = function (event) {
    var eventData = {
        originalEvent: event
    };
    if (this.fullscreen) {
        eventData.width = window.innerWidth;
        eventData.height = window.innerHeight;
    } else {
        eventData.width = this.element.clientWidth;
        eventData.height = this.element.clientHeight;
    }
    return eventData;
};

ResizeManager.prototype.processResize = function(displayObject) {
    this.dispatchEvent( displayObject, 'resize', this.eventData );
};

/**
 * Dispatches an event on the display object that has resizable set to true
 *
 * @param displayObject {PIXI.Container|PIXI.Sprite|PIXI.extras.TilingSprite} the display object in question
 * @param eventString {string} the name of the event (e.g, resize or orientation)
 * @param eventData {object} the event data object
 * @private
 */
ResizeManager.prototype.dispatchEvent = function ( displayObject, eventString, eventData )
{
    if(!eventData.stopped)
    {
        eventData.target = displayObject;
        eventData.type = eventString;

        displayObject.emit( eventString, eventData );

        if( displayObject[eventString] )
        {
            displayObject[eventString]( eventData );
        }
    }
};


/**
 * traverse through the scene graph to call given function on all displayObjects
 * that are resizable
 *
 * @param displayObject {PIXI.Container|PIXI.Sprite|PIXI.extras.TilingSprite} the displayObject that will be resized (recurcsivly crawls its children)
 * @param [func] {Function} the function that will be called on each resizable object. The displayObject will be passed to the function
 */
ResizeManager.prototype.processInteractive = function (displayObject, func)
{
    if(!displayObject || !displayObject.visible)
    {
        return false;
    }

    // resize parent first
    if (displayObject.resizable) {
        func(displayObject);
    }

    var children = displayObject.children;

    for (var i = children.length-1; i >= 0; i--) {
        // unlike the InteractionManager we iterate over ALL children
        // and check every one if it is resizable, because
        // we assume that resize is something that could affect every component
        // not only the one that has focus.
        var child = children[i];
        this.processInteractive(child, func);
    }
};

ResizeManager.prototype.destroy = function(){
    this.removeEvents();
    this.removeAllListeners();
    this.renderer = null;
    this.eventData = null;
    this.onResize = null;
};

PIXI.WebGLRenderer.registerPlugin('resize', ResizeManager);
PIXI.CanvasRenderer.registerPlugin('resize', ResizeManager);


/***/ }),
/* 44 */
/***/ (function(module, exports, __webpack_require__) {

var LayoutAlignment = __webpack_require__(11);

/**
 * HorizontalLayout - just set alignment to
 * LayoutAlignment.HORIZONTAL_ALIGNMENT
 *
 * @class HorizontalLayout
 * @extends GOWN.layout.LayoutAlignment
 * @memberof GOWN.layout
 * @constructor
 */
function HorizontalLayout() {
    LayoutAlignment.call(this);
    this.alignment = LayoutAlignment.HORIZONTAL_ALIGNMENT;
}

HorizontalLayout.prototype = Object.create( LayoutAlignment.prototype );
HorizontalLayout.prototype.constructor = HorizontalLayout;
module.exports = HorizontalLayout;


/***/ }),
/* 45 */
/***/ (function(module, exports, __webpack_require__) {

var TiledLayout = __webpack_require__(12);

/**
 * Tiled columns Layout
 * (roughly based on starling TiledColumnsLayout)
 *
 * @class TiledColumnsLayout
 * @extends GOWN.layout.TiledLayout
 * @memberof GOWN.layout
 * @constructor
 */

function TiledColumnsLayout() {
    TiledLayout.call(this);
    this._paging = TiledLayout.PAGING_VERTICAL;
    this._orientation = TiledLayout.ORIENTATION_COLUMNS;
}

TiledColumnsLayout.prototype = Object.create( TiledLayout.prototype );
TiledColumnsLayout.prototype.constructor = TiledColumnsLayout;
module.exports = TiledColumnsLayout;

/**
 * Quickly sets both <code>horizontalGap</code> and <code>verticalGap</code>
 * to the same value. The <code>gap</code> getter always returns the
 * value of <code>verticalGap</code>, but the value of
 * <code>horizontalGap</code> may be different.
 *
 * @default 0
 *
 * @see #_horizontalGap
 * @see #_verticalGap
 * @property gap
 * @type Number
 */
Object.defineProperty(TiledColumnsLayout.prototype, 'gap', {
    set: function(value) {
        this._verticalGap = value;
        this._horizontalGap = value;
        this._needUpdate = true;
    },
    get: function() {
        return this._verticalGap;
    }
});


/***/ }),
/* 46 */
/***/ (function(module, exports, __webpack_require__) {

var TiledLayout = __webpack_require__(12);

/**
 * Tiled rows Layout
 * (roughly based on starling TiledRowsLayout)
 *
 * @class TiledRowsLayout
 * @extends GOWN.layout.TiledLayout
 * @memberof GOWN.layout
 * @constructor
 */
function TiledRowsLayout() {
    TiledLayout.call(this);
    this._paging = TiledLayout.PAGING_HORIZONTAL;
    this._orientation = TiledLayout.ORIENTATION_ROWS;
}

TiledRowsLayout.prototype = Object.create( TiledLayout.prototype );
TiledRowsLayout.prototype.constructor = TiledRowsLayout;
module.exports = TiledRowsLayout;

/**
 * Quickly sets both <code>horizontalGap</code> and <code>verticalGap</code>
 * to the same value. The <code>gap</code> getter always returns the
 * value of <code>horizontalGap</code>, but the value of
 * <code>verticalGap</code> may be different.
 *
 * @default 0
 *
 * @see #_horizontalGap
 * @see #_verticalGap
 *
 * @property gap
 * @type Number
 */
Object.defineProperty(TiledRowsLayout.prototype, 'gap', {
    get: function() {
        return this._horizontalGap;
    },
    set: function(value) {
        this._verticalGap = value;
        this._horizontalGap = value;
        this._needUpdate = true;
    }
});


/***/ }),
/* 47 */
/***/ (function(module, exports, __webpack_require__) {

var LayoutAlignment = __webpack_require__(11);

/**
 * VerticalLayout - just set alignment to
 * LayoutAlignment.VERTICAL_ALIGNMENT
 *
 * @class VerticalLayout
 * @extends GOWN.layout.LayoutAlignment
 * @memberof GOWN.layout
 * @constructor
 */
function VerticalLayout() {
    LayoutAlignment.call(this);
    this.alignment = LayoutAlignment.VERTICAL_ALIGNMENT;
}

VerticalLayout.prototype = Object.create( LayoutAlignment.prototype );
VerticalLayout.prototype.constructor = VerticalLayout;
module.exports = VerticalLayout;


/***/ }),
/* 48 */
/***/ (function(module, exports, __webpack_require__) {

var Shape = __webpack_require__(1);

/**
 * basic arrow shape
 *
 * @class Arrow
 * @extends GOWN.shapes.Shape
 * @memberof GOWN.shapes
 * @constructor
 */
function Arrow(color, alpha, tailWidth, tailHeight, width, height) {
    this.tailHeight = tailHeight;
    this.tailWidth = tailWidth;
    Shape.call(this, color, alpha, width, height);
}

Arrow.prototype = Object.create( Shape.prototype );
Arrow.prototype.constructor = Arrow;
module.exports = Arrow;

/**
 * draw the arrow during redraw.
 *
 * @method _drawShape
 * @private
 */
Arrow.prototype._drawShape = function() {
    // start y-positon of tail
    var tailY = Math.floor((this._height-this.tailHeight)/2);
    // draw arrow tail
    this.moveTo(0, tailY)
        .lineTo(this.tailWidth, tailY)
        .lineTo(this.tailWidth, 0)
        .lineTo(this._width, Math.floor(this._height/2))
        .lineTo(this.tailWidth, this._height)
        .lineTo(this.tailWidth, tailY+this.tailHeight)
        .lineTo(0, tailY+this.tailHeight);
};


/***/ }),
/* 49 */
/***/ (function(module, exports, __webpack_require__) {

var Shape = __webpack_require__(1);

/**
 * basic diamond shape
 *
 * @class Diamond
 * @extends GOWN.shapes.Shape
 * @memberof GOWN.shapes
 * @constructor
 */
function Diamond(color, alpha, width, height) {
    Shape.call(this, color, alpha, width, height);
}

Diamond.prototype = Object.create( Shape.prototype );
Diamond.prototype.constructor = Diamond;
module.exports = Diamond;

/**
 * draw the diamond during redraw.
 *
 * @method _drawShape
 * @private
 */
Diamond.prototype._drawShape = function() {
    this.moveTo(this._width/2, 0)
        .lineTo(this._width, this._height/2)
        .lineTo(this._width/2, this._height)
        .lineTo(0, this._height/2)
        .lineTo(this._width/2, 0);
};


/***/ }),
/* 50 */
/***/ (function(module, exports, __webpack_require__) {

var Shape = __webpack_require__(1);

/**
 * basic ellipse shape
 *
 * @class Ellipse
 * @extends PIXI.shape.Shape
 * @memberof PIXI.shape
 * @constructor
 */
function Ellipse(color, alpha, width, height) {
    Shape.call(this, color, alpha, width, height);
}

Ellipse.prototype = Object.create( Shape.prototype );
Ellipse.prototype.constructor = Ellipse;
module.exports = Ellipse;

/**
 * draw the ellipse during redraw.
 *
 * @method _drawShape
 * @private
 */
Ellipse.prototype._drawShape = function() {
    

    this.drawEllipse(this.width/2, this.height/2, 
        Math.abs(this.width/2), 
        Math.abs(this.height/2));
};


/***/ }),
/* 51 */
/***/ (function(module, exports, __webpack_require__) {

var Shape = __webpack_require__(1);

/**
 * basic line
 *
 * @class Line
 * @extends PIXI.shape.Shape
 * @memberof PIXI.shape
 * @constructor
 */

function Line(color, alpha, width, height, lineWidth, reverse) {
    this._reverse = reverse;
    Shape.call(this, color, alpha, width, height);
    this.lineWidth = lineWidth || 1;
}

Line.prototype = Object.create( Shape.prototype );
Line.prototype.constructor = Line;
module.exports = Line;

/**
 * draw the rect during redraw. will use drawRoundRect if a radius is provided.
 *
 * @method _drawShape
 * @private
 */
Line.prototype._drawShape = function() {
    if (this.reverse) {
        this.moveTo(this._width, 0);
        this.lineTo(0, this._height);
    } else {
        this.moveTo(0, 0);
        this.lineTo(this._width,this._height);
    }
};

/**
 * The radius of the rectangle border, setting this will redraw the component.
 *
 * @property color
 * @type Number
 */
Object.defineProperty(Line.prototype, 'reverse', {
    get: function() {
        return this._reverse;
    },
    set: function(reverse) {
        this._reverse = reverse;
        this.invalid = true;
    }
});


/**
 * update before draw call
 * Line has to be drawn different than other Shapes
 *
 * @method redraw
 */
Line.prototype.redraw = function() {
    if(!this.invalid) {
        return;
    }

    var lineWidth = this.lineWidth;
    this.clear();
    this.lineStyle(lineWidth, this.color);
    this._drawShape();

    this.invalid = false;
};


/***/ }),
/* 52 */
/***/ (function(module, exports, __webpack_require__) {

var Shape = __webpack_require__(1);

/**
 * basic rectangular shape
 *
 * @class Rect
 * @extends GOWN.shapes.Shape
 * @memberof GOWN.shapes
 * @constructor
 */

function Rect(color, alpha, width, height, radius) {
    Shape.call(this, color, alpha, width, height);
    this._radius = radius;
}

Rect.prototype = Object.create( Shape.prototype );
Rect.prototype.constructor = Rect;
module.exports = Rect;

/**
 * draw the rect during redraw. will use drawRoundRect if a radius is provided.
 *
 * @method _drawShape
 * @private
 */
Rect.prototype._drawShape = function() {
    if (this.radius) {
        this.drawRoundedRect(
            Math.min(this._width, 0), 
            Math.min(this._height, 0), 
            Math.abs(this._width),
            Math.abs(this._height),
            this.radius);
    } else {
        this.drawRect(
            Math.min(this._width, 0), 
            Math.min(this._height, 0), 
            Math.abs(this._width),
            Math.abs(this._height));
    }
};

/**
 * The radius of the rectangle border, setting this will redraw the component.
 *
 * @property color
 * @type Number
 */
Object.defineProperty(Rect.prototype, 'radius', {
    get: function() {
        return this._radius;
    },
    set: function(radius) {
        this._radius = radius;
        this.invalid = true;
    }
});


/***/ }),
/* 53 */
/***/ (function(module, exports, __webpack_require__) {

var Theme = __webpack_require__(21);

/**
 * load theme from .json file.
 *
 * @class Theme
 * @memberof GOWN
 * @constructor
 */
function ThemeParser(jsonPath, global) {
    Theme.call(this, global);

    // components that show something and can be used as skin (see GOWN.shapes)
    this.skinComponents = this.skinComponents || this.getSkinComponents();

    this.addThemeData(jsonPath);
}

ThemeParser.prototype = Object.create( Theme.prototype );
ThemeParser.prototype.constructor = ThemeParser;
module.exports = ThemeParser;

// load theme data
ThemeParser.DATA_LOADED = 'data_loaded';

/**
 * get component classes that can create skins (in general all GOWN.shapes)
 * note that image textures are not components
 */
ThemeParser.prototype.getSkinComponents = function () {
    var cmps = {};
    if (GOWN.shapes) {
        cmps.rect = GOWN.shapes.Rect;
        cmps.diamond = GOWN.shapes.Diamond;
        cmps.ellipse = GOWN.shapes.Ellipse;
        cmps.line = GOWN.shapes.Line;
    }
    return cmps;
};

ThemeParser.prototype.loadComplete = function(loader, resources) {
    this.setCache(resources);

    if (resources) {
        var res = resources[this._jsonPath];
        if (res) {
            this.themeData = res.data;
        }

        this.applyTheme();
        Theme.prototype.loadComplete.call(this, loader, resources);
    }
};

ThemeParser.prototype.themeApplyTheme = Theme.prototype.applyTheme;
ThemeParser.prototype.applyTheme = function() {
    if (!this.themeData) {
        return;
    }
    this.parseData(this.themeData);
    this.themeApplyTheme();
};

/**
 * get scale9 grid data from theme data
 */
ThemeParser.prototype.getScale9 = function(scale) {
    return new PIXI.Rectangle(
        parseInt(scale[0])*this.themeScale, parseInt(scale[1])*this.themeScale,
        parseInt(scale[2])*this.themeScale, parseInt(scale[3])*this.themeScale);
};

/**
 * create new skin from theme data
 * @param data {String}
 * @returns {function}
 */
ThemeParser.prototype.skinFromData = function(skinData, data) {
    if (skinData.type === 'texture') {
        var scale9;
        if (skinData.scale9 && skinData.scale9 in data.grids) {
            scale9 = this.getScale9(data.grids[skinData.scale9]);
        } else {
            return this.getImage(skinData.texture);
        }
        if (!(skinData.texture in data.frames) && window.console) {
            window.console.error('texture not found in texture atlas: ' +
                skinData.texture + ' ' +
                'please check ' + this._jsonPath);
            return null;
        }

        return this.getScaleContainer(skinData.texture, scale9, skinData.middleWidth, skinData.centerHeight);
    } else if (skinData.type in this.skinComponents) {
        // keep component in scope
        var CmpClass = this.skinComponents[skinData.type];
        return function() {
            var cmp = new CmpClass();
            for (var key in skinData) {
                if (key === 'type') {
                    continue;
                }
                cmp[key] = skinData[key];
            }
            return cmp;
        };
    }
};

/**
 * create dictionary containing skin data (including default values)
 * @param stateName name of current state (e.g. GOWN.Button.UP) {String}
 * @param skinData data gathered from previous runs {String}
 * @param data new data that will be copied into skinData {Object}
 */
ThemeParser.prototype.getSkinData = function(stateName, skinData, data) {
    if (!data) {
        return;
    }

    var copyInto = function(source, target) {
        if (!source) {
            return;
        }
        for (var key in source) {
            target[key] = source[key];
        }
    };

    // get default skin for all states...
    copyInto(data.all, skinData);

    // ... override default values for current state
    copyInto(data[stateName], skinData);
};

ThemeParser.prototype.parseData = function(data) {
    this.hoverSkin = data.hoverSkin;
    this.thumbSkin = data.thumbSkin;
    this.themeScale = data.themeScale || 1.0;

    if (data.textStyle) {
        this.textStyle.fill = data.textStyle.fill;
        this.textStyle.fontFamily = data.textStyle.fontFamily;
    }
    if (!data.skins) {
        return;
    }

    for (var componentName in data.skins) {
        if (componentName === 'default') {
            continue;
        }
        // create skin for componentName (e.g. button) from data

        var states = data.skins[componentName];
        //var skins = data.skins[componentName];
        for (var stateName in states) {
            if (stateName === 'all') {
                continue;
            }

            var skinData = {};
            // set defaults
            this.getSkinData(stateName, skinData, data.skins.default);

            // override defaults with component data
            if (componentName in data.skins) {
                this.getSkinData(stateName, skinData, data.skins[componentName]);
            }

            // create skin from skinData for current skin
            var skin = this.skinFromData(skinData, data);
            if (skin) {
                // skin.minWidth
                this.setSkin(componentName, stateName, skin);
            }
        }
    }
};

ThemeParser.prototype.addThemeData = function(jsonPath) {
    this.addImage(jsonPath);
};


/***/ }),
/* 54 */
/***/ (function(module, exports, __webpack_require__) {

/**
 * @file        Main export of the gown.js util library
 * @author      Andreas Bresser <andreasbresser@gmail.com>
 * @copyright   2015 Andreas Bresser
 * @license     {@link https://github.com/brean/gown.js/blob/master/LICENSE|Apache License}
 */

/**
 * @namespace GOWN.util
 */
module.exports = {
    position:               __webpack_require__(28),
    ScaleContainer:         __webpack_require__(24),
    SliderData:             __webpack_require__(25),
    Tween:                  __webpack_require__(26),
    resizeScaling:          __webpack_require__(29),
    roundToPrecision:       __webpack_require__(8),
    roundToNearest:         __webpack_require__(56),
    roundDownToNearest:     __webpack_require__(55),
    roundUpToNearest:       __webpack_require__(57),
    mixin:                  __webpack_require__(27)
};


/***/ }),
/* 55 */
/***/ (function(module, exports, __webpack_require__) {

var roundToPrecision = __webpack_require__(8);

/**
 * Rounds a Number <em>down</em> to the nearest multiple of an input. For example, by rounding
 * 16 down to the nearest 10, you will receive 10. Similar to the built-in function Math.floor().
 *
 * @param	numberToRound		the number to round down
 * @param	nearest				the number whose mutiple must be found
 * @return	the rounded number
 *
 * @see Math#floor
 */
module.exports = function(number, nearest) {
    nearest = nearest || 1;
    if(nearest === 0) {
		return number;
	}
	return Math.floor(roundToPrecision(number / nearest, 10)) * nearest;
};


/***/ }),
/* 56 */
/***/ (function(module, exports, __webpack_require__) {

var roundToPrecision = __webpack_require__(8);

/**
 * Rounds a Number to the nearest multiple of an input. For example, by rounding
 * 16 to the nearest 10, you will receive 20. Similar to the built-in function Math.round().
 *
 * @param	numberToRound		the number to round
 * @param	nearest				the number whose mutiple must be found
 * @return	the rounded number
 *
 * @see Math#round
 */

module.exports = function(number, nearest) {
    nearest = nearest || 1;
    if(nearest === 0) {
		return number;
	}
	var roundedNumber = Math.round(roundToPrecision(number / nearest, 10)) * nearest;
    return roundToPrecision(roundedNumber, 10);
};


/***/ }),
/* 57 */
/***/ (function(module, exports, __webpack_require__) {

var roundToPrecision = __webpack_require__(8);

/**
 * Rounds a Number <em>up</em> to the nearest multiple of an input. For example, by rounding
 * 16 up to the nearest 10, you will receive 20. Similar to the built-in function Math.ceil().
 *
 * @param	numberToRound		the number to round up
 * @param	nearest				the number whose mutiple must be found
 * @return	the rounded number
 *
 * @see Math#ceil
 */
module.exports = function(number, nearest) {
    nearest = nearest || 1;
    if(nearest === 0) {
		return number;
	}
	return Math.ceil(roundToPrecision(number / nearest, 10)) * nearest;
};


/***/ }),
/* 58 */
/***/ (function(module, exports, __webpack_require__) {

/* WEBPACK VAR INJECTION */(function(global) {// full version of gown
// (includes pixi-layout and pixi-shape, so you only need to add pixi.js
//  and gown.js into your html file)
if (typeof PIXI === 'undefined') {
    if (window.console) {
        window.console.warn('pixi.js has to be loaded before loading gown.js');
    }
} else {

    var core = module.exports = __webpack_require__(41);
    // basic shapes
    core.shapes = {
        Shape:          __webpack_require__(1),
        Arrow:          __webpack_require__(48),
        Diamond:        __webpack_require__(49),
        Ellipse:        __webpack_require__(50),
        Line:           __webpack_require__(51),
        Rect:           __webpack_require__(52)
    };

    // layouting
    core.utils = {
            itemDimensions:       __webpack_require__(13)
    };

    core.layout = {
        HorizontalLayout:     __webpack_require__(44),
        Layout:               __webpack_require__(10),
        LayoutAlignment:      __webpack_require__(11),
        TiledColumnsLayout:   __webpack_require__(45),
        TiledLayout:          __webpack_require__(12),
        TiledRowsLayout:      __webpack_require__(46),
        VerticalLayout:       __webpack_require__(47)
    };

    // controls
    core.Application =            __webpack_require__(31);
    core.AutoComplete =           __webpack_require__(32);
    core.Button =                 __webpack_require__(4);
    core.Check =                  __webpack_require__(33);
    core.InputControl =           __webpack_require__(5);
    core.LayoutGroup =            __webpack_require__(14);
    core.List =                   __webpack_require__(15);
    core.PickerList =             __webpack_require__(34);
    core.Radio =                  __webpack_require__(35);
    core.Scrollable =             __webpack_require__(6);
    core.ScrollBar =              __webpack_require__(16);
    core.ScrollContainer =        __webpack_require__(36);
    core.Scroller =               __webpack_require__(9);
    core.ScrollText =             __webpack_require__(37);
    core.ScrollThumb =            __webpack_require__(17);
    core.Slider =                 __webpack_require__(38);
    core.TextInput =              __webpack_require__(18);
    core.TextArea =               __webpack_require__(39);
    core.ToggleButton =           __webpack_require__(0);
    core.ToggleGroup =            __webpack_require__(40);

    // data
    core.ListCollection = __webpack_require__(20);

    // control renderer
    core.DefaultListItemRenderer =  __webpack_require__(19);

    // skin
    core.Theme =           __webpack_require__(21);
    core.ThemeFont =       __webpack_require__(22);
    core.ThemeParser =     __webpack_require__(53);

    // manager
    core.ResizeManager =     __webpack_require__(43);
    core.KeyboardManager =   __webpack_require__(42);

    // add core plugins.
    core.utils = __webpack_require__(54);

    // use default pixi loader
    core.loader = PIXI.loader;

    // export GOWN globally.
    global.GOWN = core;
}

/* WEBPACK VAR INJECTION */}.call(exports, __webpack_require__(30)))

/***/ })
/******/ ]);
//# sourceMappingURL=gown.js.map