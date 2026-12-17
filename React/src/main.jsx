import ReactDom from "react-dom/client";

const root = ReactDom.createRoot(document.getElementById("root"));
// const root1 = ReactDom.createRoot(document.getElementById("root1"));
// import App from "./app";
// import { Student } from "./student";
// import Stu from "./student.jsx"; 

// import { App } from "./6class/app";
// import { Diy3 } from "./DIY practise/diy3";
// import { Diytest5 } from "./DIY practise/diy5";
// import { Diy6 } from "./DIY practise/diy6";



// import { App } from "./6class/app";
// import { App2 } from "./6class/app2";
// import { Diy4 } from "./DIY practise/diy4";
// import { App } from "./7class/app";
// import { App1 } from "./7class/app1";
// import { App } from "./8class/app";
// import { App } from "./9class/app";
// import { App } from "./11class/app";
// import { App } from "./12class/app";
// import { Diy10 } from "./DIY practise/diy10";
// import { Diy7 } from "./DIY practise/diy7";
// import { Diy8 } from "./DIY practise/diy8";
// import { Diy9 } from "./DIY practise/diy9";
// import { Diy10 } from "./DIY practise/diy10";
// import { Diy11 } from "./DIY practise/diy11";
// import { Diy12 } from "./DIY practise/diy12";
// import { Diy13 } from "./DIY practise/diy13";
// import { Diy14 } from "./DIY practise/diy14";
// import { App } from "./13class/app";
// import { App } from "./DIY practise/diy15A";
// import { App } from "./DIY practise/useEffect/app";
//  import { App } from "./14class/app";
//  import { App } from "./14class/14B/app";
//  import { App } from "./29class/app";

// ==================redux part1 start==================
// import { App } from "./30class/app";
// import { configureStore } from "@reduxjs/toolkit";
// import {Provider} from 'react-redux';
// import demoReducer from "./30class/demoSlice";
// const store=configureStore({
//     reducer:{
//         abc:demoReducer
//     }
// });
// root.render(<Provider store={store}><App/></Provider>)

// ==================redux part1 start==================
// ==================redux part2 start==================
// import { App } from "./32class/app";
// import { configureStore } from "@reduxjs/toolkit";
// import {Provider} from 'react-redux';
// import demoReducer from "./32class/demoSlice";
// import userReducer from './32class/userSlice';
// const store=configureStore({
//     reducer:{
//         abc:demoReducer,
//         xyz:userReducer
//     }
// });
// root.render(<Provider store={store}><App/></Provider>)

// ==================redux part2 end ==================
// ==================class 32 start==================
import { App } from "./32class/app";
import ReactDOM from "react-dom/client"
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from 'react-redux';
import productsReducer from './32class/productsSlice';
import cartReducer from "./32class/cartSlice"
const store = configureStore({
    reducer: {
        abc: productsReducer,
        xyz:cartReducer
    }
});
root.render(<Provider store={store}><App /></Provider>)

// ================== class 32 end ==================
//  import { App } from "./16class/app";

/*const Student = () => {
    return (
        <div>
            <h3>Student component</h3>
            <p>some text goes here</p>
        </div>
    );
}*/

// const root = createRoot(document.getElementById("root"));
// root.render(<Student/>)
// root.render(<Stu/>)
// const name = "kunal"
// const element = <div>some text goes here Name is :{name}

/*const add=(fn,sn)=>{
        return fn+sn;
}
const element =
    (<div>
        some text goes <br />
        here Name is :{name} <hr />
        result is : {add(20,30)}
    </div>);
root.render(element)
*/

// root.render(<App/>)

// root.render(<App />)
// root.render(<App1/>)
// root.render(<App2/>)
// root.render(<Diy4/>)
// root.render(<Diy4/>)
// root.render(<Diy3/>)
// root.render(<Diytest5/>)
// root.render(<Diy6/>)
// root.render(<Diy7 />)
// root.render(<Diy8/>)
// root.render(<Diy9/>)
// root.render(<Diy10/>)
// root1.render(<Diy10/>)
// root.render(<Diy11 />)
// root.render(<Diy12 />)
// root.render(<Diy14 />)
// root.render(<App />)