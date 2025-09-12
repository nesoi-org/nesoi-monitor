<template>
    <div ref="graph" class="w-100 h-100" style="background: #000408"/>
    <v-navigation-drawer
      v-model="(selected as any as boolean)"
      location="right"
    >
        <ElementView
            v-model="selected"
        />
    </v-navigation-drawer>
</template>

<script lang="ts" setup>
import { useAppStore } from '@/stores/app';
import type { Container, Device, Environment, Link, Node } from '@nesoi/architect-for-browser/types/core.module';
import cytoscape from 'cytoscape';

const graph = useTemplateRef<HTMLDivElement>('graph');

const app = useAppStore();

onMounted(() => {
    fetch();
})

const selected = ref<Environment | Device | Container | Node | Link | false>(false);

async function fetch() {
    const nodes = await app.run('core', trx => trx.bucket('node').readAll());
    const links = await app.run('core', trx => trx.bucket('link').readAll());
    const devices = await app.run('core', trx => trx.bucket('device').readAll());
    const envs = await app.run('core', trx => trx.bucket('environment').readAll());
    
    var cy = cytoscape({
        container: graph.value,
        elements: [
            ...nodes.map(node => ({
                classes: 'node',
                data: { id: 'node:'+node.id, alias: node.alias, color: node.color, parent: 'device:'+node.device_id }
            })),
            ...links.map(link => ({
                classes: 'link',
                data: { id: 'link:'+link.id, alias: link.alias, color: link.color, source: 'node:'+link.from_node_id, target: 'node:'+link.to_node_id }
            })),
            ...devices.map(device => ({
                classes: 'device',
                data: { id: 'device:'+device.id, alias: device.alias, color: device.color, parent: 'env:'+device.environment_id }
            })),
            ...envs.map(env => ({
                classes: 'env',
                data: { id: 'env:'+env.id, alias: env.alias, color: env.color }
            })),
        ],
        style: [ // the stylesheet for the graph
            {
                selector: ':selected',
                css: {
                    'color': '#f6b43a',
                    'background-color': '#f6b43a',
                }
            },
            {
                selector: ':active',
                css: {
                    'color': '#c6b43a',
                    'background-color': '#c6b43a',
                }
            },
            {
                selector: '.env',
                style: {
                    'shape': 'round-rectangle',
                    'color': 'data(color)',
                    'font-size': '12px',
                    'border-color': 'data(color)',
                    'corner-radius': '8px',
                    'background-color': '#000408',
                    'label': 'data(alias)'
                }
            },
            {
                selector: '.device',
                style: {
                    'shape': 'round-rectangle',
                    'color': 'data(color)',
                    'border-color': 'data(color)',
                    'font-size': '9px',
                    'corner-radius': '8px',
                    'background-color': '#000A0D',
                    'label': 'data(alias)'
                }
            },
            {
                selector: '.node',
                style: {
                    // 'shape': 'round-diamond',
                    'color': 'data(color)',
                    'font-size': '10px',
                    // 'background-color': 'data(color)',
                    'label': 'data(alias)'
                }
            },
            {
                selector: 'edge',
                style: {
                    'width': 1,
                    'line-color': '#ccc',
                    'target-arrow-color': '#ccc',
                    'target-arrow-shape': 'triangle',
                    'curve-style': 'bezier',
                    'label': ''
                }
            }
        ],
        layout: {
            name: 'grid',
            rows: 1
        },
        boxSelectionEnabled: true,
    });

    cy.on('select', ev => {
        updateSelected(cy)
    })
    cy.on('unselect', ev => {
        updateSelected(cy)
    })
}

async function updateSelected(cy: cytoscape.Core) {
    const els = cy.elements(':selected');
        if (els.length !== 1) {
            selected.value = false;
        }
        else {
            const _id = els[0].data('id');
            const [type, id] = _id.split(':');
            switch (type) {
                case 'node':
                    selected.value = await app.run('core', trx => trx.bucket('node').viewQuery({ id }).firstOrFail()); break;
                case 'link':
                    selected.value = await app.run('core', trx => trx.bucket('link').viewQuery({ id }).firstOrFail()); break;
                case 'device':
                    selected.value = await app.run('core', trx => trx.bucket('device').viewQuery({ id }).firstOrFail()); break;
                case 'env':
                    selected.value = await app.run('core', trx => trx.bucket('environment').viewQuery({ id }).firstOrFail()); break;
            }
        }
}

</script>