export default function PostCard({title, body}) {
    const postCardStyle = {
        margin: '20px',
        padding: '15px',
        border: '1px solid #ccc',
    };

    return (
        <div style={postCardStyle}>
            <h2>{title}</h2>
            <p>{body}</p>
        </div>
    );
}