import { execFileSync } from "node:child_process";
import * as fs from "node:fs/promises";
import * as os from "node:os";
import * as path from "node:path";

const __dirname = import.meta.dirname;
const source = path.join(__dirname, "../dist");

const SMB_SERVER = "diskstation";
const SMB_SHARE = "web";
const SITE_DIR = "talk-list";

const exists = async (dir) => {
    try {
        await fs.stat(dir);
        return true;
    } catch {
        return false;
    }
};

/*
 * On Linux, GNOME mounts smb://diskstation/web through GVFS under
 * /run/user/<uid>/gvfs. The server name there may be "diskstation" or
 * "diskstation.local", depending on how the share was opened.
 */
const findGvfsShare = async () => {
    const gvfs = `/run/user/${os.userInfo().uid}/gvfs`;
    if (!(await exists(gvfs))) return undefined;
    const mounts = await fs.readdir(gvfs);
    const mount = mounts.find((name) =>
        new RegExp(`^smb-share:server=${SMB_SERVER}(\\.local)?,share=${SMB_SHARE}$`, "i").test(name),
    );
    return mount && path.join(gvfs, mount);
};

const linuxShare = async () => {
    let share = await findGvfsShare();
    if (!share) {
        console.log(`🔌 Mounting smb://${SMB_SERVER}/${SMB_SHARE}`);
        execFileSync("gio", ["mount", `smb://${SMB_SERVER}/${SMB_SHARE}`], { stdio: "inherit" });
        share = await findGvfsShare();
    }
    return share;
};

/* The root of the web share, for the OS this runs on. DEPLOY_ROOT overrides it. */
const findShareRoot = async () => {
    if (process.env.DEPLOY_ROOT) return process.env.DEPLOY_ROOT;
    switch (process.platform) {
        case "win32":
            return "W:\\";
        case "darwin":
            return `/Volumes/${SMB_SHARE}`;
        case "linux":
            return linuxShare();
        default:
            throw new Error(`Deploying from ${process.platform} is not supported; set DEPLOY_ROOT`);
    }
};

/*
 * A plain read and write per file. fs.cp copies with copyfile, which also sets
 * the file mode; a GVFS SMB mount does not support that and fails with ENOTSUP.
 */
const copyDir = async (from, to) => {
    await fs.mkdir(to, { recursive: true });
    for (const entry of await fs.readdir(from, { withFileTypes: true })) {
        const src = path.join(from, entry.name);
        const dest = path.join(to, entry.name);
        if (entry.isDirectory()) {
            await copyDir(src, dest);
        } else {
            await fs.writeFile(dest, await fs.readFile(src));
        }
    }
};

const shareRoot = await findShareRoot();
if (!shareRoot || !(await exists(shareRoot))) {
    console.error(`❌ The web share is not available${shareRoot ? ` at ${shareRoot}` : ""}`);
    process.exit(1);
}
if (!(await exists(source))) {
    console.error(`❌ ${source} not found; run the build first`);
    process.exit(1);
}

const destination = path.join(shareRoot, SITE_DIR);

await fs.rm(destination, { recursive: true, force: true });
console.log(`🗑️  ${destination} removed`);
await fs.mkdir(destination, { recursive: true });
console.log(`🪄  ${destination} created`);
await copyDir(source, destination);
console.log(`🎉 Files copied from ${source} to ${destination}`);
process.exit(0);
