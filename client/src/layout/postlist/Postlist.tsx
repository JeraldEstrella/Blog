import Postcard from '../../components/postcard/Postcard';

type Post = {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  image: string;
};

const Postlist = ({ post }: { post: Post[] }) => {
  return (
    <div className='w-full flex flex-wrap items-center flex-row gap-10 flex-1 flex-shrink'>
      {post && post.map((item) => <Postcard data={item} key={item.id} />)}
    </div>
  );
};

export default Postlist;
