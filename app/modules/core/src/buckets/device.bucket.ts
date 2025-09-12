import nesoi from "$";

export default nesoi.bucket('core::device')
  .model($ => ({
    _t: $.literal<'device'>(/device/),

    id: $.string,
    alias: $.string,
    color: $.string.optional,

    type_id: $.string,

    environment_id: $.string,

    ssh_address: $.string.optional,
    ssh_credential_id: $.string.optional,

    env: $.dict($.string)
  }))
  .graph($ => ({
    ssh_credential: $.one('credential', {
      id: {'.': 'ssh_credentials_id'}
    })
  }))