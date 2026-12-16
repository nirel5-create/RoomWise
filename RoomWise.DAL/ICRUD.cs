using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RoomWise.DAL
{
    public interface ICRUD<T>
    {
        List<T> GetAll();
        T Get(int id);
        bool AddNew(T entity);
        bool Update(T entity);
        bool Delete(int id);

    }
}
