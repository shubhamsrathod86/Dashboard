# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

- React, Vite, Tailwind CSS
- JXS, Virtual DOM, Diffing Process
- Class, Function 
- React LifeCycle Methods
- Props, Component, States
- Hooks: useState and useEffect

Virtual DOM 

- 1. Render phase : crate virtual DOM
- 2. diffing phase : it compare the new Virtual DOM with the previous one (Diffing algorithm)
- 3. Reconciliation Phase : Update only those part in the real DOM that have changed

class Based Component vs Function Based Component

React LifeCycle Methods(Component)
    - Mounting 
        - Constructor 
        - grtDrivedStateFromProps
        - render() // Pure Function
        - ComponentDidMount()
    - Updating 
        - getDrivedStateFromProps
        - ShouldComponentUpdate
        - render()
        - getSnapshotBeforeUpdate()
        - componentDidUpdate(prevProps, prevstate, snapShot)
    - Unmounting
        - ComponentWillUnmount()

Hooks

    useState();

    UseEffect(); to perform side effect in functional components

    useContext();

    useRef(); use the initial values  

    useMemo(); use memo vise computed valus 

    useCallBack();

    custom hook use

Redux : Redux a lightweight javascript library that provides a pattern and structure for managing application state.
--Global state management library

Redux principle:
    1.Single source of truth 
    2.State is read only : action -> type (increment)
    3.Changes are made by pure function

--core terminology about redux:

    --Store
    store holds the entire state tree of the application
    it created using create store or configure store
    only one store should exist per application

    --Action it describes what action happens
    -action has
    
    --reducers 
    -they are pure function that takes current state an action and written the new state
    reducers should never mutate the state directly 
    based on the action type a update copy to return the

    --use selector 
    -it is modern hook from react redux simplifies with the redux store it directly retrives the data from the store without the need map state to prop function
core terminology about redux

