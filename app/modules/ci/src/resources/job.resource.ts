import nesoi from "$";

export default nesoi.resource('ci::job')
    .bucket('job')
    .view()
    .query()
    .create($ => $)
    .update($ => $)
    .delete($ => $)