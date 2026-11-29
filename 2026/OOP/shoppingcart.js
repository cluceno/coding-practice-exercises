/* 

Write a class ShoppingCart that manages items in a cart.

The constructor takes no arguments; the cart starts empty.
.addItem(name, price) — adds an item; returns the new item count.
.removeItem(name) — removes the item by name. Returns a result object { success: true } if it was found and removed, 
or { success: false, reason: "Item not found" } if it wasn't — so the caller decides what to do, rather than the method logging or throwing.
.total() — returns the sum of all item prices.
.count() — returns the number of items.

*/

class ShoppingCart {
    #items = [];

    addItem(name, price) {
        return this.#items.push({name, price});
    }

    removeItem(name) {
        const index = this.#items.findIndex(item => item.name === name);

        if (index === -1) {
            return { success: false, reason: "Item not found" };
        }

        this.#items.splice(index, 1);
        return {success: true};
    }

    total() {
        let total = this.#items.reduce((sum, item) => {
            return sum + item.price;
        }, 0)

        return total;
    }

    count() {
        return this.#items.length;
    }
}

const cart = new ShoppingCart();
console.log(cart.addItem("apple", 1.50));    // 1
console.log(cart.addItem("bread", 3.00));    // 2
console.log(cart.total());                   // 4.50
console.log(cart.count());                   // 2
console.log(cart.removeItem("apple"));       // { success: true }
console.log(cart.removeItem("xyz"));         // { success: false, reason: "Item not found" }
console.log(cart.total());                   // 3.00
console.log(cart.count());                   // 1

/* 

Key learning points: 

1. if you don't need to pass in anything to create a new instance of an object, using a class, then you don't need a constructor. You can create any variable you need 
for each instance by declaring a class field. 

2. Making the class field private ensures that it cannot be manipulated. 

3. .push returns the length of the array 

4. Use dot notation if you want the value of the key. item.name identifies the key name and then you can compare the value. If you use item[name] it tries to 
use the value itself and will return as undefined. 

5. findIndex() is an array method that returns the first match. If there are no matches, it returns -1. 

6. This structure makes use of the pattern to return data that the DOM can eventually use. 

7. .splice() removes part of an array and returns what it removed. Here we just used it to remove the selected item. The first parameter is the index we want to remove, and the 
second is how many items to remove starting from that index. 

Overall impression: This was a great exercise to learn about class syntax. It was a great review of some of them methods I was already using as well. I still need 
more reps to learn the nuances of class syntax. 

*/ 