import axios from 'axios'

interface Post {
    id: number
    title: string
    body: string
    userId?: number
}

export interface PostState {
    posts: Post[]
    dialogVisible: boolean
    isPostsLoading: boolean
    selectedSort: string
    sortOptions: Array<{ value: string; name: string }>
    searchedQuery: string
    page: number
    limit: number
    totalPages: number
}

export default {
    state: (): PostState => ({
        posts: [],
        dialogVisible: false,
        isPostsLoading: false,
        selectedSort: "",
        sortOptions: [
            { value: "title", name: "по названию" },
            { value: "body", name: "по описанию" }
        ],
        searchedQuery: '',
        page: 1,
        limit: 10,
        totalPages: 0
    }),
    
    getters: {
        sortedPosts(state: PostState): Post[] {
            if (!state.selectedSort) return state.posts
            
            return [...state.posts].sort((a, b) => {
                const field = state.selectedSort as keyof Post
                const aValue = String(a[field] ?? '')
                const bValue = String(b[field] ?? '')
                return aValue.localeCompare(bValue)
            })
        },
        
        sortedAndSearchedPosts(state: PostState, getters: any): Post[] {
            const query = state.searchedQuery.toLowerCase().trim()
            if (!query) return getters.sortedPosts
            
            return getters.sortedPosts.filter((post: Post) =>
                post.title.toLowerCase().includes(query)
            )
        }
    },
    
    mutations: {
        setPosts(state: PostState, posts: Post[]) {
            state.posts = posts
        },
        addPosts(state: PostState, posts: Post[]) {
            state.posts = [...state.posts, ...posts]
        },
        setIsLoading(state: PostState, isLoading: boolean) {
            state.isPostsLoading = isLoading
        },
        setPage(state: PostState, page: number) {
            state.page = page
        },
        setSelectedSort(state: PostState, selectedSort: string) {
            state.selectedSort = selectedSort
        },
        setTotalPages(state: PostState, totalPages: number) {
            state.totalPages = totalPages
        },
        setSearchQuery(state: PostState, searchQuery: string) {
            state.searchedQuery = searchQuery
        },
        setDialogVisible(state: PostState, visible: boolean) {
            state.dialogVisible = visible
        },
        removePost(state: PostState, postId: number) {
            state.posts = state.posts.filter(p => p.id !== postId)
        },
        addPost(state: PostState, post: Post) {
            state.posts.unshift(post)
        },
        incrementPage(state: PostState) {
            state.page++
        }
    },
    
    actions: {
        async fetchPosts({ state, commit }: any) {
            try {
                commit('setIsLoading', true)
                const response = await axios.get("https://jsonplaceholder.typicode.com/posts", {
                    params: {
                        _page: state.page,
                        _limit: state.limit
                    }
                })
                
                const totalPages = Math.ceil(Number(response.headers['x-total-count']) / state.limit)
                commit('setTotalPages', totalPages)
                commit('setPosts', response.data)
                
                console.log('Посты загружены:', response.data.length)
            } catch (error) {
                alert(error)
            } finally {
                commit('setIsLoading', false)
            }
        },
        
        async loadMorePosts({ state, commit }: any) {
            if (state.isPostsLoading || state.page >= state.totalPages) return
            
            try {
                commit('incrementPage')
                
                const response = await axios.get("https://jsonplaceholder.typicode.com/posts", {
                    params: {
                        _page: state.page,
                        _limit: state.limit
                    }
                })
                
                commit('addPosts', response.data)
                console.log('Добавлено постов:', response.data.length)
            } catch (error) {
                alert(error)
                commit('setPage', state.page - 1)
            }
        },
        
        async createPost({ commit }: any, post: Post) {
            try {                
                commit('addPost', { ...post, id: Date.now() })
                commit('setDialogVisible', false)
            } catch (error) {
                alert(error)
            }
        },
        
        deletePost({ commit }: any, post: Post) {
            commit('removePost', post.id)
        }
    },
    
    namespaced: true
}