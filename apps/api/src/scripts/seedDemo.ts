import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { loadConfig } from '@shipshape/config';
import { UserModel } from '../models/User.js';
import { WorkspaceMemberModel, WorkspaceModel } from '../models/Workspace.js';
import { ProjectModel } from '../models/Project.js';

const DEMO_EMAIL = 'nexusoperations001@gmail.com';

async function main() {
  const config = loadConfig();
  await mongoose.connect(config.MONGODB_URI);

  // Generate a fresh cryptographically random password; store ONLY its bcrypt hash.
  const oneTimePassword = `ShipShape!${crypto.randomBytes(9).toString('base64url')}`;
  const passwordHash = await bcrypt.hash(oneTimePassword, 12);

  let user = await UserModel.findOne({ email: DEMO_EMAIL });
  if (!user) {
    user = await UserModel.create({
      email: DEMO_EMAIL,
      passwordHash,
      name: 'ShipShape Demo Lead',
      experienceMode: 'beginner',
    });
  } else {
    user.passwordHash = passwordHash;
    await user.save();
  }

  let workspace = await WorkspaceModel.findOne({ slug: 'shipshape-demo-org' });
  if (!workspace) {
    workspace = await WorkspaceModel.create({
      name: 'ShipShape Demo Org',
      slug: 'shipshape-demo-org',
      ownerId: user._id,
    });
  }

  await WorkspaceMemberModel.updateOne(
    { workspaceId: workspace._id, userId: user._id },
    { $set: { role: 'Owner' } },
    { upsert: true }
  );

  const sampleProjects = [
    {
      name: 'Checkout Demo App (Simulated Fixture)',
      slug: 'checkout-demo-app',
      description: 'Controlled demo fixture with intentional a11y, API, and perf scenarios.',
      defaultBranch: 'main',
    },
    {
      name: 'Orders API Service (Simulated Fixture)',
      slug: 'orders-api-service',
      description: 'Sample Node.js/Express microservice for k6 and security scan demos.',
      defaultBranch: 'main',
    },
  ];

  for (const proj of sampleProjects) {
    await ProjectModel.updateOne(
      { workspaceId: workspace._id, slug: proj.slug },
      { $setOnInsert: { ...proj, workspaceId: workspace._id, createdBy: user._id } },
      { upsert: true }
    );
  }

  console.log('=== ShipShape Demo Account Seeded / Reset ===');
  console.log(`Email:        ${DEMO_EMAIL}`);
  console.log(`One-Time Pwd: ${oneTimePassword}`);
  console.log(`Workspace:    ${workspace.name} (${workspace.slug})`);
  console.log('Note: Only the bcrypt hash is stored in MongoDB. Re-run this script to rotate.');

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error('[seedDemo] Failed:', err);
  process.exit(1);
});
