import nesoi from "$";

export default nesoi.bucket('ci::log')
    .model($ => ({
        id: $.int,
        
        job_id: $.string,
        device_id: $.string,
        outcome: $.enum(['ok','error']),

        logs: $.string,

        start_datetime: $.datetime,
        end_datetime: $.datetime,
    }))