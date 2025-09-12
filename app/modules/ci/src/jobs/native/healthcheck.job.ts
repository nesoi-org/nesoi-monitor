import nesoi from "$";

export default nesoi.job('ci::healthcheck')
    .message('', $ => ({
        nodes: $.list($.id('core::node'))
    }))
    .input('@')
    .method($ => {
        
    })