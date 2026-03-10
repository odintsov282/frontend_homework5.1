import React, { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { api } from '../services'
import s from '../components/post-card/post-card.module.scss'
import { Comment } from '../components/post-comment/post-comment'
export const PostPage = () => {
	const {postId} = useParams()
	const [post, setPost] = useState(null)
	const [comments, setComments] = useState([])
	const [isFetchedPost, setIsFetchedPost] = useState(false)
	const [isFetchedCom, setIsFetchedCom] = useState(false)

	useEffect(() => {

		setIsFetchedPost(false)
		setIsFetchedCom(false)

		if(postId){
			api.getPostById(postId).then(res => {
				setPost(res.data)
				setIsFetchedPost(true)
			})

			api.getComments(postId).then(res => {
				setComments(res.data)
				setIsFetchedCom(true)
			})
		}
	},[postId])

	if(!isFetchedPost) return <p>Loading...</p>
	if(!isFetchedCom) return <p>Loading...</p>

	return (
		<div>
			<NavLink to={'/'} className={s.home}>домой</NavLink>
			<h3 className={s.title}>{post?.title}</h3>
			<p className={s.body}>{post?.body}</p>

			<h3 className={s.comments_title}>Comments</h3>

			<div className='wrapper'>
				{comments.map(el => (
					<Comment comment={el}/>
				))}
			</div>

			<h4>PostPage: {postId}</h4>

		</div>
	)
}
