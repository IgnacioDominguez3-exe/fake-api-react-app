export default function PostForm({
     title,
     body, 
     handleOnSubmit,
    handleOnChange
     }) {
    return (
        <div>
            <form onSubmit={handleOnSubmit}>
                <label htmlFor="title">Title: </label>
                <input
                    type="text"
                    name="title"
                    id="title"
                    value={title}
                    onChange={handleOnChange}
                    placeholder="Enter title"
                />
                <br />
                <label htmlFor="body">Body: </label>
                <input type="text"
                    name="body"
                    id="body"
                    value={body}
                    onChange={handleOnChange}
                    placeholder="Enter body"
                />
                <br />
                <button>Submit</button>
            </form>
        </div>
    );
}