/**
 * GitHub Repository Synchronization & Export Manager
 */

export interface SyncStatus {
  repoUrl: string;
  branch: string;
  lastSyncedAt: string | null;
  status: 'idle' | 'syncing' | 'synced' | 'error';
  message: string;
}

export async function syncDiligenceMemoToGithub(
  companyName: string,
  memoJson: string,
  githubToken?: string
): Promise<{ success: boolean; message: string; fileUrl?: string }> {
  const repoOwner = 'jtbeers';
  const repoName = 'vc-investment-analyst';
  const fileName = `diligence_memos/${companyName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_memo.json`;

  if (!githubToken) {
    // Return simulated success with commit instructions & downloadable package if no token is entered
    return {
      success: true,
      message: `Memo formatted for repository sync to ${repoOwner}/${repoName}/${fileName}. Ready to commit via Git CLI or GitHub OAuth.`,
      fileUrl: `https://github.com/${repoOwner}/${repoName}/blob/main/${fileName}`
    };
  }

  try {
    const contentB64 = btoa(unescape(encodeURIComponent(memoJson)));
    const url = `https://api.github.com/repos/${repoOwner}/${repoName}/contents/${fileName}`;

    const response = await fetch(url, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${githubToken}`,
        'Content-Type': 'application/json',
        'Accept': 'application/vnd.github.v3+json'
      },
      body: JSON.stringify({
        message: `chore(memo): Add Pre-IC Screening Memo for ${companyName}`,
        content: contentB64,
        branch: 'main'
      })
    });

    if (response.ok) {
      const data = await response.json();
      return {
        success: true,
        message: `Successfully synced Pre-IC Screening Memo to GitHub repository!`,
        fileUrl: data?.content?.html_url || `https://github.com/${repoOwner}/${repoName}`
      };
    } else {
      const errData = await response.json();
      return {
        success: false,
        message: `GitHub API returned status ${response.status}: ${errData.message || 'Push failed'}`
      };
    }
  } catch (err: any) {
    return {
      success: false,
      message: `Failed to sync to GitHub API: ${err?.message || 'Network error'}`
    };
  }
}
