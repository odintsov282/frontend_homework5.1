import c from './post-comment.module.scss'

export const Comment = ({ comment }) => {
    return (
        <div className={c.comment}>
            <h6 className={c.name}>{comment?.name}</h6>
            <p className={c.body}>{comment?.body}</p>
            <p>{comment?.email}</p>
        </div>
    )
}