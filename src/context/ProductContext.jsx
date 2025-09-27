import { createContext, useState, useEffect, useContext} from 'react'
//The hierarchy is createContext, ProductContext.Provider, 

// creating a named context for products.  The created ProductContext has a provider component.
const ProductContext = createContext() // previously we exported this.  The useProducts hook at end of this file now does the export

export function ProductProvider({children}) { // see main.jsx for wrapping app.jsx with Product.Provider.  
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]= useState(null)

    useEffect(
    ()=> {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products')//This is a proxy for http://localhost:3000/products.  See Vite.config.js file.
                if (!res.ok ) throw new Error('Failed to fetch products')
                const data = await res.json()
                console.log(data)
                setProducts(data)
            }
            catch (err) {
                setError(err.message)
            }
            finally {
                setLoading(false)
            }
        }

    fetchProducts()

    }, [])
  
    return (
        <ProductContext.Provider value = {{products, loading, error}}> {/* These props are passed to {children} */}
            {children} {/* The props from App.jsx populate children. See main.jsx */}
        </ProductContext.Provider>
    )
}

export function useProducts() {
  return useContext(ProductContext)
}

/*
The useContext Hook in React provides functional components with access to context values, enabling the sharing of data across the component tree without the need for "prop drilling."
How useContext Works:
Create a Context: First, a Context object is created using React.createContext(). This object can optionally be initialized with a default value.
Code

    import React, { createContext } from 'react';

    const MyContext = createContext('Default Value');
Provide the Context: A Provider component, MyContext.Provider, is used to wrap the part of the component tree where the context value needs to be accessible. The value prop of the Provider sets the data that will be shared.
Code

    function App() {
      const sharedData = { user: 'John Doe', theme: 'dark' };
      return (
        <MyContext.Provider value={sharedData}>
          <ChildComponent />
        </MyContext.Provider>
      );
    }
Consume the Context: In any functional component within the Provider's subtree, the useContext Hook can be used to access the provided value. It takes the Context object as an argument and returns its current value.
Code

    import React, { useContext } from 'react';
    import { MyContext } from './MyContext'; // Assuming MyContext is exported from a separate file

    function ChildComponent() {
      const contextValue = useContext(MyContext);
      return (
        <div>
          <p>User: {contextValue.user}</p>
          <p>Theme: {contextValue.theme}</p>
        </div>
      );
    }
Benefits of useContext:
Avoids Prop Drilling: 
Eliminates the need to pass props down through multiple levels of nested components, 
simplifying code and improving readability.

Global State Management: Provides a straightforward way to manage and 
share global or semi-global state across different parts of an application.

Accessibility: Makes shared data easily accessible to any component within the context's scope.

Considerations:
Re-renders: Components consuming a context will re-render whenever the context's value changes,
 which can impact performance if the context updates frequently.

Appropriate Use Cases: While powerful, useContext is best suited for data that is 
truly global or required by many components, such as theme settings, authentication status, or user preferences. 
For local state, useState or useReducer are typically more appropriate.

Another version:

These are results for vscode js: What is the hierarchy of functions in react useContext
Search instead for vscode js: What is the hierarachy of functions in react useContext
AI Overview
In React, useContext is not a hierarchical function on its own but rather a hook that consumes context values from a provider in the component tree. The hierarchy is established by how you set up the different functions and components that make up the Context API. 
The core hierarchy of functions and components in the React Context API is as follows:
createContext()
MyContext.Provider
useContext(MyContext)
1. createContext()
At the top of the hierarchy is createContext, the function you call once to create a context object. 
It is called outside of any components and typically exported from its own file.
It takes a default value as an optional argument, which is used if a component tries to consume the context without a matching provider above it in the tree. 
jsx
// src/contexts/ThemeContext.js
import { createContext } from 'react';

// Create a context with a default value of 'light'
export const ThemeContext = createContext('light');
2. <MyContext.Provider>
The context object returned by createContext has a Provider component attached to it. This is the component that makes the context value available to all its descendants. 
You wrap the parent component (or the root of your application) with the Provider to define the scope where the context is accessible.
The Provider accepts a value prop, which is the data that will be passed down the component tree.
Any time the value prop changes, all consuming components within that provider's tree will re-render. 
jsx
// src/App.js
import { useState } from 'react';
import { ThemeContext } from './contexts/ThemeContext';
import Toolbar from './components/Toolbar';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    // The Provider makes the 'theme' state available to all components inside
    <ThemeContext.Provider value={theme}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}
3. useContext(MyContext)
Finally, the useContext hook is at the lowest level of the hierarchy, used by the consumer components to read the context's value. 
It is called inside a functional component and takes the context object (e.g., ThemeContext) as an argument.
The hook automatically finds the closest matching Provider above it in the component tree and returns its value prop.
This removes the need for "prop drilling," or passing data through many intermediate components that don't need it. 
jsx



*/