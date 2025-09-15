/*const name = "Sara";
let age = 15;

const greet = () => {
    return `Hello I'm ${name} and I have a ${age} years`;
};
console.log(greet());*/

/*const scores = [10, 15, 20, 18];

const sum = scores.map(s => s + 1);
console.log(sum);

const passed = scores.filter(s => s > 15);
console.log(passed);

const avg = scores. reduce((sum, s) => sum + s, 0) / scores.length;
console.log(avg);*/

const getUser = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await res.json(); 

    console.log(user.name);
    console.log(user.email);

};

getUser();
