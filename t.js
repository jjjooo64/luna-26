export default (
    function setup(name="t",bindname="b",nameRandom="tr",bindnameRandom="br"){
        Function.prototype[nameRandom]
          = function (minMilliseconds,variation,...args){
                var t = this; 
                var handle;
                const p 
                  = new Promise(
                        function (resolve,reject){
                            handle 
                              = window.setTimeout(
                                    () => resolve( t(...args) )
                                    , minMilliseconds * (variation*Math.random() + 1)
                                );
                        }
                    );
                p.clear = () => window.clearTimeout(handle); 
                return p;
        
            };
        Function.prototype[bindnameRandom]
          = function (thisObject, minMilliseconds, variation, ...args){
                return this.bind(thisObject)[nameRandom](minMilliseconds, variation, ...args);
            };
        Function.prototype[name]
          = function (milliseconds, ...args){
                return this[nameRandom](milliseconds, 0, ...args);
            };
        Function.prototype[bindname]
          = function (thisObject, milliseconds, ...args){
                return this.bind(thisObject)[nameRandom](milliseconds, 0, ...args);
            };
    }
)