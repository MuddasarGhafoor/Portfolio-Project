// src/lib/github.ts

import { Octokit } from 'octokit';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

export async function updateDataFile(content: any) {
  try {
    const owner = process.env.GITHUB_REPO_OWNER;
    const repo = process.env.GITHUB_REPO_NAME;
    const path = process.env.GITHUB_FILE_PATH || 'src/lib/data.json';

    // Get current file to get SHA
    const { data: fileData } = await octokit.rest.repos.getContent({
      owner: owner!,
      repo: repo!,
      path: path,
    });

    // Update file
    const updatedContent = Buffer.from(JSON.stringify(content, null, 2)).toString('base64');
    
    await octokit.rest.repos.createOrUpdateFileContents({
      owner: owner!,
      repo: repo!,
      path: path,
      message: 'Update data.json via admin panel',
      content: updatedContent,
      sha: (fileData as any).sha,
    });

    return { success: true };
  } catch (error) {
    console.error('GitHub update error:', error);
    throw new Error('Failed to update data file');
  }
}

export async function getDataFile() {
  try {
    const owner = process.env.GITHUB_REPO_OWNER;
    const repo = process.env.GITHUB_REPO_NAME;
    const path = process.env.GITHUB_FILE_PATH || 'src/lib/data.json';

    const { data: fileData } = await octokit.rest.repos.getContent({
      owner: owner!,
      repo: repo!,
      path: path,
    });

    const content = Buffer.from((fileData as any).content, 'base64').toString('utf-8');
    return JSON.parse(content);
  } catch (error) {
    console.error('GitHub fetch error:', error);
    throw new Error('Failed to fetch data file');
  }
}