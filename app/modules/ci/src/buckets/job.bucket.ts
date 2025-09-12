import nesoi from "$";

export default nesoi.bucket('ci::job')
    .model($ => ({
        id: $.string,
        alias: $.string,
        color: $.string.optional,

        environment_ids: $.list($.string),
        device_ids: $.list($.string),
        container_ids: $.list($.string),
        node_ids: $.list($.string),
        link_ids: $.list($.string),

        type: $.enum(['native', 'custom']),
        native_job_name: $.enum(['healthcheck', 'db.export', 'db.import']).optional,
        custom_routine_id: $.string.optional,

        input: $.dict($.union($.string, $.float, $.int)).default({})
    }))