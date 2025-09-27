import ProductList from './components/ProductList'
//* Remember to start db.json: - json-server --watch src/data/db.json --port 3000

const App = () => {
  return ( 
    <>
      <div className='min-h-screen bg-gray-100 p-6'>
        <h1 className='text-3xl font-bold mb-6'>
          🛒 Product Catalog
        </h1>
         <ProductList  /> {/*removed products={products} */}
      </div>
    </>

  );
}
 
export default App;

/*
When executing const res = await fetch('http://localhost:3000/products'), 
the res variable holds a Response object. This object is a representation of the entire HTTP response, 
including headers, status code, and the raw body of the response, 
but the body itself is in a ReadableStream format. 

*It is not yet in a directly usable JavaScript data structure like an array or object.

*The subsequent step, const data = await res.json(), is necessary because:
Parsing the Response Body: The fetch API returns the response body as a stream of bytes. 
To work with this data in JavaScript, it needs to be parsed into a specific format. 
The json() method is a convenient way to parse the response body when the server is expected to 
send data in JSON format.

Asynchronous Operation: Parsing the response body, especially if it's large, can take time. 
The json() method returns a Promise, allowing this parsing to happen asynchronously without blocking 
the main thread. The await keyword ensures that the execution pauses until the JSON parsing is 
complete and the resulting JavaScript object is assigned to data.

In essence, res is the raw HTTP response, and res.json() transforms the raw, streamed body content into 
a usable JavaScript object or array, assuming the content is valid JSON.
*/