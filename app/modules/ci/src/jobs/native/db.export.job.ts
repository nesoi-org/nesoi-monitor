import nesoi from "$";
import { NesoiDatetime } from "nesoi/lib/engine/data/datetime";

export default nesoi.job('ci::db.export')
    .message('', $ => ({
        node: $.id('core::node')
    }))
    .message('output', $ => ({
        node: $.id('core::node'),
        timestamp: $.datetime,
        data: $.dict($.any)
    }))
    .input('@')
    .output.msg('@.output')

    .assert($ => $.msg.node.type === 'db' || 'Node must be a Database')
    
    .method($ => {
        
        console.log($.msg.node);

        return {
            $: 'db.export.output',
            node: $.msg.node,
            timestamp: NesoiDatetime.now(),
            data: {}
        }
    })