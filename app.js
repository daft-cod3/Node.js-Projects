


    const http = require('http')

    const server = http.createServer((req,res)=>{
        if(req.url === '/'){
            res.end('Welcome to our Home Page')
            return
        }
        else if(req.url === '/about'){
            res.end('This is our short History')
            return
        }
        res.end(`
            <h1>Oops!</h1>
            <p>We could not find the page you are looking for</p>
            <a href="/">Homepage</a>
        `)
    })

    server.listen(5000)


    const _ = require('lodash');

    const items = [1,[2,[3,[4]]]]
    const newItems = _.flattenDeep(items)
    console.log(newItems)
    console.log("Hello there!")