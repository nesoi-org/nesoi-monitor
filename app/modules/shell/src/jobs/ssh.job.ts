import nesoi from "$";
import { Device } from ".nesoi/core.module";
import UI from "nesoi/lib/engine/cli/ui";
import Shell from "nesoi/lib/engine/util/shell";

export default nesoi.job('shell::ssh')
    
    .message('', $ => ({
        device: $.id('core::device')
    }))
    .message('interactive', $ => ({
    }))
    .input('@', '@.interactive')
    
    .method(async $ => {
        
        let device;
        
        if ($.msg.$ === 'ssh.interactive') {
            const devices = await $.trx.bucket('core::device').readAll();
            if (!devices.length) {
                UI.error('No devices registered.')
                return;
            }
            else {
                const selected = await UI.select<Device>('Pick a device', devices, d => d.alias);
                device = selected.value;
            }
        }
        else {
            device = $.msg.device;
        }

        if (!device.ssh_address) {
            throw new Error('Device has no SSH address');
        }
        if (!device.ssh_credential_id) {
            throw new Error('Device has no SSH credential');
        }

        const credential = await $.trx.bucket('core::device').readLink('credential');
        if (!credential) {
            throw new Error(`SSH credential '${device.ssh_credential_id}' not found`);
        }

        const [host, port] = device.ssh_address.split(':');

        let cmd;
        switch (credential.type) {
            case 'pass':
                cmd = `ssh -o StrictHostKeyChecking=no -o PubkeyAuthentication=no ${port ? '-p ' + port : ''} ${credential.user}:${credential.value}@${host}`;
            case 'ssh_key':
                cmd = `ssh -o StrictHostKeyChecking=no -o IdentitiesOnly=yes -i ${credential.value} ${port ? '-p ' + port : ''} ${credential.user}@${host}`;
        }

        await Shell.cmd(process.cwd(), cmd);
    })