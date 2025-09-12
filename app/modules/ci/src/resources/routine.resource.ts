import nesoi from "$";

export default nesoi.resource('ci::routine')
    .bucket('routine')
    .view()
    .query()
    .create($ => $)
    .update($ => $)
    .delete($ => $)