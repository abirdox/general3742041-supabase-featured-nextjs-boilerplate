import { Session } from "@supabase/supabase-js";
import { supabase } from "./config";

export async function fetchUserDetails(session?: Session) {
    return await supabase.from('user-details').select()
}

export async function signUpNewUser(email: string, password: string) {
    return await supabase.auth.signUp({ email, password })
}

export async function signInWithEmail(email: string, password: string) {
    return await supabase.auth.signInWithPassword({ email, password })
}

export async function resetPasswordForEmail(email: string) {
    return await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: 'http://example.com/account/update-password',
    })
}

// Contact
export async function fetchContacts() {
    return await supabase.from('contact').select()
}

export async function fetchContactByUser(session?: Session) {
    return await supabase.from('contact').select().eq('user_id', session?.user.id)
}

export async function createContactByUser(contact: any, session?: Session) {
    return await supabase.from('contact').insert(contact)
}

export async function updateContactByUser(contact: any, id: string, session?: Session) {
    return await supabase.from('contact').update(contact).eq('user_id', session?.user.id).eq('id', id).select()
}

// Experience
export async function fetchAllExperiences() {
    return await supabase.from('experience').select().order('start_date', { ascending: false })
}

export async function fetchExperiencesByUser(session?: Session) {
    return await supabase.from('experience').select().eq('user_id', session?.user.id).order('start_date', { ascending: false })
}

export async function createExperienceByUser(experience: any, session?: Session) {
    return await supabase.from('experience').insert(experience)
}

export async function updateExperienceByUser(experience: any, id: string, session?: Session) {
    return await supabase.from('experience').update(experience).eq('user_id', session?.user.id).eq('id', id).select()
}

export async function deleteExperienceByUser(id: string, session?: Session) {
    return await supabase.from('experience').delete().eq('user_id', session?.user.id).eq('id', id).select()
}

// Service
export async function fetchAllServices() {
    return await supabase.from('service').select().order('level', { ascending: false })
}

export async function fetchServicesByUser(session?: Session) {
    return await supabase.from('service').select().eq('user_id', session?.user.id).order('level', { ascending: false })
}

export async function createServiceByUser(service: any, session?: Session) {
    return await supabase.from('service').insert(service)
}

export async function updateServiceByUser(service: any, id: string, session?: Session) {
    return await supabase.from('service').update(service).eq('user_id', session?.user.id).eq('id', id).select()
}

export async function deleteServiceByUser(id: string, session?: Session) {
    return await supabase.from('service').delete().eq('user_id', session?.user.id).eq('id', id).select()
}

// Project
export async function fetchAllProjects() {
    return await supabase.from('project').select().order('start_date', { ascending: false })
}

export async function fetchProjectsByUser(session?: Session) {
    return await supabase.from('project').select().eq('user_id', session?.user.id).order('start_date', { ascending: false })
}

export async function createProjectByUser(project: any, session?: Session) {
    return await supabase.from('project').insert(project)
}

export async function updateProjectByUser(project: any, id: string, session?: Session) {
    return await supabase.from('project').update(project).eq('user_id', session?.user.id).eq('id', id).select()
}

export async function deleteProjectByUser(id: string, session?: Session) {
    return await supabase.from('project').delete().eq('user_id', session?.user.id).eq('id', id).select()
}

// Content
export async function fetchAllContents() {
    return await supabase.from('content').select().order('created_at', { ascending: false })
}

export async function fetchContentsByUser(session?: Session) {
    return await supabase.from('content').select().eq('user_id', session?.user.id).order('created_at', { ascending: false })
}

export async function createContentByUser(content: any, session?: Session) {
    return await supabase.from('content').insert(content)
}

export async function updateContentByUser(content: any, id: string, session?: Session) {
    return await supabase.from('content').update(content).eq('user_id', session?.user.id).eq('id', id).select()
}

export async function deleteContentByUser(id: string, session?: Session) {
    return await supabase.from('content').delete().eq('user_id', session?.user.id).eq('id', id).select()
}

// Storage
export async function removeFiles(names: string[]) {
    return await supabase
        .storage
        .from('public_bucket')
        .remove(names)
}

