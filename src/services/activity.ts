import { getSupabase } from "../lib/supabase";
import { fetchRecentCommits } from "./github";
import type { Database } from "../types/database.types";

type BlogPostRow = Database["public"]["Tables"]["blog_posts"]["Row"];
type CertRow = Database["public"]["Tables"]["certs"]["Row"];
type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];

export type ActivityKind = "commit" | "blog" | "cert" | "project";

export interface ActivityItem {
    id: string;
    kind: ActivityKind;
    label: string;
    message: string;
    url: string;
    date: string;
}

async function fetchLatestBlogPosts(limit = 10): Promise<ActivityItem[]> {
    try {
        const { data, error } = await getSupabase()
            .from("blog_posts")
            .select("*")
            .eq("status", "published")
            .order("created_at", { ascending: false })
            .limit(limit);
        if (error || !data) return [];
        return (data as BlogPostRow[])
            .map((post) => ({
                id: `blog-${post.id}`,
                kind: "blog" as const,
                label: "Blog",
                message: post.title,
                url: `/blog/${post.slug}`,
                date: (post.published_at || post.created_at) as string,
            }));
    } catch {
        return [];
    }
}

async function fetchLatestCerts(limit = 10): Promise<ActivityItem[]> {
    try {
        const { data, error } = await getSupabase()
            .from("certs")
            .select("*")
            .eq("status", "published")
            .order("created_at", { ascending: false })
            .limit(limit);
        if (error || !data) return [];
        return (data as CertRow[])
            .map((cert) => ({
                id: `cert-${cert.id}`,
                kind: "cert" as const,
                label: "Certification",
                message: cert.issuer ? `${cert.name} · ${cert.issuer}` : cert.name,
                url: cert.verify_url || "/skills",
                date: (cert.issue_date || cert.created_at) as string,
            }));
    } catch {
        return [];
    }
}

async function fetchLatestProjects(limit = 10): Promise<ActivityItem[]> {
    try {
        const { data, error } = await getSupabase()
            .from("projects")
            .select("*")
            .eq("status", "published")
            .order("created_at", { ascending: false })
            .limit(limit);
        if (error || !data) return [];
        return (data as ProjectRow[])
            .map((project) => ({
                id: `project-${project.id}`,
                kind: "project" as const,
                label: "Project",
                message: project.title,
                url: `/projects`,
                date: (project.published_at || project.created_at) as string,
            }));
    } catch {
        return [];
    }
}

async function fetchLatestCommitsAsActivity(): Promise<ActivityItem[]> {
    try {
        const commits = await fetchRecentCommits();
        return commits.map((commit) => ({
            id: `commit-${commit.id}`,
            kind: "commit" as const,
            label: commit.repo,
            message: commit.message,
            url: commit.url,
            date: commit.date,
        }));
    } catch {
        return [];
    }
}

/**
 * Interleaves multiple categories in round-robin fashion so the feed
 * doesn't get completely dominated by commits or sorted exclusively by date.
 */
function interleaveActivities(pools: ActivityItem[][], maxTotal = 25): ActivityItem[] {
    const result: ActivityItem[] = [];
    // Deep clone array queues
    const queues = pools.map((pool) => [...pool]);
    let added = true;

    while (added && result.length < maxTotal) {
        added = false;
        for (const queue of queues) {
            if (queue.length > 0 && result.length < maxTotal) {
                result.push(queue.shift()!);
                added = true;
            }
        }
    }

    return result;
}

export async function fetchActivityFeed(limit = 25): Promise<ActivityItem[]> {
    const [commits, certs, blogPosts, projects] = await Promise.all([
        fetchLatestCommitsAsActivity(),
        fetchLatestCerts(),
        fetchLatestBlogPosts(),
        fetchLatestProjects(),
    ]);

    // Round-robin blend across git commits, certifications, blog posts, and projects
    return interleaveActivities([commits, certs, blogPosts, projects], limit);
}
