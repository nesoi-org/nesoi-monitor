<template>
    <v-container v-if="model">
        <v-row class="text-title text-primary">
            {{ model.alias }}
        </v-row>
        <v-row class="text-subtitle text-secondary">
            {{ model.id }}
        </v-row>
        <v-row>
            <v-list class="w-100">
                <v-list-item
                    v-for="job in jobs"
                    :key="job.id"
                    @click="runJob(job)"
                    class="bg-primary"
                    prepend-icon="mdi-wrench"
                >
                    {{ job.alias }}
                </v-list-item>
            </v-list>
        </v-row>
        <v-row class="text-caption bg-background" style="white-space: pre-wrap">
            {{ JSON.stringify(model,undefined,2) }}
        </v-row>
    </v-container>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/stores/app';
import type { Container, Device, Environment, Link, Node } from '@nesoi/architect-for-browser/types/core.module';
import type { NQL_AnyQuery, NQL_Query } from '../../../../nesoi/build_browser/lib/elements/entities/bucket/query/nql.schema';
import type { PropType } from 'vue';
import type { Job } from '@nesoi/architect-for-browser/types/ci.module';

type Element = Environment | Device | Container | Node | Link;

const model = defineModel({
    type: Object as PropType<Element>,
    required: false
});

const jobs = ref<Job[]>([]);

const app = useAppStore();

watch(model, value => {
    if (!value) return;
    fetchJobs(value);
})

async function fetchJobs(value: Element) {
    let query: NQL_AnyQuery = {}
    switch (value._t) {
        case 'environment':
            query['env_ids contains'] = value.id; break;
        case 'device':
            query['device_ids contains'] = value.id; break;
        case 'container':
            query['container_ids contains'] = value.id; break;
        case 'node':
            query['node_ids contains'] = value.id; break;
        case 'link':
            query['link_ids contains'] = value.id; break;
    }
    jobs.value = await app.run('ci', trx => trx.bucket('job').query(query).all())
}

async function runJob(job: Job) {
    console.log(job);
}

</script>