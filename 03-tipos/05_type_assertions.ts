let someValue: any = "This is a string";

// Method 1: Using 'as' (Most common)
let castedLength = (someValue as string).length;

// Method 2: Using <> (Not recommended in React/JSX because of syntax conflicts)
let castedLength2 = (<string>someValue).length;

console.log(`The length is: ${castedLength}`);
