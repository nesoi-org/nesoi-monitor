import nesoi from "$";

export default nesoi.bucket('ci::routine')
    .model($ => ({
        id: $.string,
        alias: $.string,
        color: $.string.optional,

        dependencies: $.list($.string),
        script: $.string
    }))