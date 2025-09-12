import nesoi from "$";

export default nesoi.job('ci::db.import')
    .message('', $ => ({
        node: $.id('core::node'),
        json: $.dict($.any)
    }))
    .input('@')

    .assert($ => $.msg.node.type === 'db' || 'Node must be a Database')
    
    .method($ => {
        
        console.log($.msg.node);

    })