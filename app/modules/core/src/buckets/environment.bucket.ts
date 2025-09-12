import nesoi from "$";

export default nesoi.bucket('core::environment')
  .model($ => ({
    _t: $.literal<'environment'>(/environment/),

    id: $.string,
    alias: $.string,
    color: $.string.optional,

    env: $.dict($.string)
  }))