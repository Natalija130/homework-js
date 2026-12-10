function checkType(value) {
    if (typeof value === 'string') {
        return 'string';
    } else if (typeof value === 'number') {
        return 'number';
    } else if (typeof value === 'boolean') {
        return 'boolean';
    } else if (typeof value === 'object') {
        return 'object';
    }
    else if (typeof value === 'undefined') {
        return 'undefined';
    }
    else {
        return 'unknown';
    }
}
console.log(checkType('Hello')); 
console.log(checkType(42)); 
console.log(checkType(true)); 
console.log(checkType({name: 'John', age: 30} )); 
console.log(checkType(undefined)); 
console.log(checkType(function(){}));