'use strict';

const hellTabClass = function(){
    /**
     *
     * @public
     * @return {DOMElement}
    **/
    this.render = function(){
        return _render();
    };

    /**
     *
     * @param {string}
     * @param {DOMElement}
     * @public
     * @return {number}
     **/
    this.add = function(title_, element_){
        _add(title_, element_);
    };

    /**
     *
     * @private
     * @type {boolean}
     **/
    let _rendered = false;

    /**
     *
     * @private
     * @type {string}
     **/
    let _current = '';


    /**
     *
     * @param {string}
     * @param {DOMElement}
     * @private
     * @return {number}
     **/
    const _add = function(title_, element_){
        if ( title_ === '')
            return ; // latter may we yeild an error but not now

        _addTabButton(title_);
        _addTabElement(title_, element_);
    };

    /**
     *
     * @private
     * @type {.Object<string, DOMElement>}
     **/
    const _tab_list = {};

    /**
     *
     * @private
     * @type {.Object<string, DOMElement>}
     **/
    const _element_list = {};

    /**
     *
     * @param {string}
     * @private
     * @return  {DOMElement}
     **/
    const _create = function (class_) {
        const out = document.createElement('div');
        out.className = class_.toString();
        return out;
    }

    /**
     *
     * @private
     * @type {DOMElement}
     **/
    const _tabs = _create('hellTabTabs')

    /**
     *
     * @private
     * @type {DOMElement}
     **/
    const _elements = _create('hellTabElements');

    /**
     *
     * @private
     * @type {DOMElement}
     **/
    const _tab = _create('hellTab');

    /**
     *
     * @param {DOMElement}
     * @private
     **/
    const _click = function(e){
        _switchTo(e.target.getAttribute('ht'));
    }

    /**
     *
     * @param {string}
     * @private
     **/
    const _switchTo = function(title_){
        for(let i in _tab_list){
               _tab_list[i].className = 'hellTabTabInActive';
               _element_list[i].className = 'hellTabElementInActive';
        }
        _tab_list[title_].className = 'hellTabTabActive';
        _element_list[title_].className = 'hellTabElementActive';
    };

    /**
     *
     * @param {string}
     * @private
     **/
    const _addTabButton = function(title_){
        const tab = _create('hellTabTabInActive');
        tab.textContent = title_.toString();
        tab.addEventListener(
           'click',
           _click
        );
        tab.setAttribute('ht', title_.toString());
        _tab_list[title_.toString()] = tab;
        _tabs.appendChild(tab);
        return tab;
    };

    /**
     *
     * @param {string}
     * @param {DOMElement}
     * @private
     **/
    const _addTabElement = function(title_, element_){
        const element = _create('hellTabElementInActive');
        element.appendChild(element_);
        _element_list[title_.toString()] = element;
        _elements.appendChild(element);
    };

    /**
     *
     * @private
     * @return {DOMElement}
    **/
    const _render = function(){
        if (_rendered == true)
            return _tab;
        _tab.appendChild(_tabs);
        _tab.appendChild(_elements);
        _rendered = true;
        for (const i in _tab_list){
            _switchTo(i);
            break;
        }
        return _tab;
    };
};
