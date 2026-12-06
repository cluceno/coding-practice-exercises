/*

parseQuery(str) — parse a URL query string into an object of key/value pairs.

*/ 

function parseQuery(str) {
    if (str === "") return {};

    let pairs = str.split("&");

    let keyValues = pairs.map(pair => pair.split("="));

    let outPut = Object.fromEntries(keyValues);

    return outPut;    
}

parseQuery("name=carvy&role=doctor")  // { name: "carvy", role: "doctor" }
parseQuery("a=1&b=2&c=3")             // { a: "1", b: "2", c: "3" }
parseQuery("key=")                    // { key: "" }
parseQuery("solo=x")                  // { solo: "x" }
parseQuery("")                        // {}

/* 

Key learning points: 

1. When there is an obvious delimiter in a string and you need to parse it, think about using split. I'm always thinking about the most complicated option first 
like using regex or looping through each character. 

2. If you have an array of arrays that contain key/value pairs, you can use Object.fromEntries(keyValues), to recreate the object. 

Overall impression: While I was able to get this exercise fairly quickly, the initial step, was still very difficult because that's where the foundation of the exercise was. 
In order to even get started, I needed to recognize the delimiter and act on it. This is a fairly simple solution but since I wasn't able to get it, I was stuck for a while. 
I overcomplicated the problem. Once the foundation was given to me, I was able to take it from there. This represents a problem with knowing what tool to use for a respective problem. 

When it comes to string parsing, I usually reach for regex or loops. I need to get out of this mindset and understand what tools are suitable for each use case. If there is an obvious
delimiter I should use split. If I need to validate or extract a pattern from a string, I should use regex. If the decision of each character depends on the previous one, use 
a loop. This exercise could've used a loop but it would have been overly complicated. 

In summary: 

delimiter --> split 
validation/extraction --> regex
state/context dependent --> loop 

*/