import nesoi from "$";
import { NesoiDatetime } from "nesoi/lib/engine/data/datetime";
import { NesoiError } from "nesoi/lib/engine/data/error";

export default nesoi.job('ci::job.run')
    .message('', $ => ({
        job: $.id('job'),
        input: $.dict($.union($.string, $.float, $.int)).default({})
    }))
    .input('@')
    .method(async $ => {

        let error: NesoiError.BaseError | undefined = undefined;
        let logs: string = '';
        const start_datetime = NesoiDatetime.now();
        try {
            // Native Job
            if ($.msg.job.type === 'native') {
                const name = $.msg.job.native_job_name!;
                await $.trx.job(name).run({
                    ...$.msg.job.input,
                    ...$.msg.input
                } as any);
            }
            // Custom Job
            else {
                // TODO
            }
        }
        catch (e: any) {
            error = e;
        }
        finally {
            const log = await $.trx.bucket('log').create({
                job_id: $.msg.job.id,
                outcome: error ? 'error' : 'ok',
                logs,
                start_datetime,
                end_datetime: NesoiDatetime.now()
            })
        }

    })